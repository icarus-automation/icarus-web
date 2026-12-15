import { execFileSync, spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PORT = 4173;
const HOST = "127.0.0.1";
const URL = `http://${HOST}:${PORT}`;
const MARKER = "Automation that works";
const READY_MS = 120_000;

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const skillDir = path.resolve(scriptDir, "..");
const runDir = path.join(skillDir, ".run");
const statePath = path.join(runDir, "state.json");
const logPath = path.join(runDir, "server.log");
const artifactsDir = path.join(skillDir, "artifacts");

function findRepo(start) {
  let dir = start;
  for (let i = 0; i < 8; i++) {
    const pkgPath = path.join(dir, "package.json");
    if (fs.existsSync(pkgPath)) {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
      if (pkg.name === "icarus-landing-page") return { dir, pkg };
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  throw new Error(
    "Could not find the icarus-landing-page package.json by walking up from the helper.",
  );
}

function readState() {
  if (!fs.existsSync(statePath)) return null;
  return JSON.parse(fs.readFileSync(statePath, "utf8"));
}

function alive(pid) {
  if (!pid) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

function listeningPids(port) {
  const out = execFileSync("netstat", ["-ano", "-p", "tcp"], {
    encoding: "utf8",
  });
  const pids = new Set();
  const needle = `:${port}`;
  for (const line of out.split(/\r?\n/)) {
    if (!line.includes("LISTENING")) continue;
    const parts = line.trim().split(/\s+/);
    if (parts.length < 5) continue;
    if (!parts[1].endsWith(needle)) continue;
    const pid = Number(parts[parts.length - 1]);
    if (Number.isFinite(pid)) pids.add(pid);
  }
  return [...pids];
}

function portBusy(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.once("error", () => resolve(true));
    server.once("listening", () => {
      server.close(() => resolve(false));
    });
    server.listen(port, HOST);
  });
}

function parentPid(pid) {
  if (process.platform !== "win32") return null;
  const out = execFileSync(
    "powershell",
    [
      "-NoProfile",
      "-Command",
      `(Get-CimInstance Win32_Process -Filter "ProcessId=${Number(pid)}").ParentProcessId`,
    ],
    { encoding: "utf8", timeout: 20_000 },
  ).trim();
  const parent = Number(out);
  return Number.isFinite(parent) && parent > 0 ? parent : null;
}

function ownsListener(rootPid, listenerPid) {
  let current = listenerPid;
  for (let i = 0; i < 8; i++) {
    if (current === rootPid) return true;
    const parent = parentPid(current);
    if (parent == null) return false;
    current = parent;
  }
  return false;
}

function killTree(pid) {
  if (process.platform === "win32") {
    const result = spawnSync("taskkill", ["/PID", String(pid), "/T", "/F"], {
      encoding: "utf8",
    });
    const text = `${result.stdout ?? ""}${result.stderr ?? ""}`;
    return result.status === 0 || /not found/i.test(text);
  }
  try {
    process.kill(-pid, "SIGTERM");
    return true;
  } catch {
    try {
      process.kill(pid, "SIGTERM");
      return true;
    } catch {
      return false;
    }
  }
}

function installedNextVersion(repo) {
  const pkgPath = path.join(repo, "node_modules", "next", "package.json");
  if (!fs.existsSync(pkgPath)) return null;
  return JSON.parse(fs.readFileSync(pkgPath, "utf8")).version;
}

function tailLog() {
  if (!fs.existsSync(logPath)) return "";
  return fs.readFileSync(logPath, "utf8").split(/\r?\n/).slice(-40).join("\n");
}

async function waitForReady() {
  const deadline = Date.now() + READY_MS;
  let last = "no response yet";
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`${URL}/`, { redirect: "follow" });
      const body = await res.text();
      if (res.status === 200 && body.includes(MARKER)) return;
      last = `HTTP ${res.status}, marker ${body.includes(MARKER) ? "present" : "missing"}`;
    } catch (err) {
      last = err instanceof Error ? err.message : String(err);
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(
    `Server did not become usable within ${READY_MS}ms (${last}).`,
  );
}

function fail(reason) {
  console.error("not-ready");
  console.error(`reason=${reason}`);
  process.exit(1);
}

async function launch() {
  const { dir: repo, pkg } = findRepo(scriptDir);
  const existing = readState();
  if (existing && alive(existing.pid)) {
    console.error(
      `A verification server is already running as pid ${existing.pid} at ${existing.url}. Run doctor, or cleanup before launching another.`,
    );
    process.exit(1);
  }
  if (existing) fs.rmSync(statePath, { force: true });

  if (await portBusy(PORT)) {
    const owners = listeningPids(PORT);
    console.error(
      `Port ${PORT} on ${HOST} is already in use${owners.length ? ` by pid ${owners.join(", ")}` : ""}. This helper will not attach to it and will not kill it.`,
    );
    process.exit(1);
  }

  const nextBin = path.join(repo, "node_modules", "next", "dist", "bin", "next");
  if (!fs.existsSync(nextBin)) {
    console.error(
      "next is not installed. From the repo root run: bun install\nThe lockfile is bun.lock.",
    );
    process.exit(1);
  }

  fs.mkdirSync(runDir, { recursive: true });
  fs.mkdirSync(artifactsDir, { recursive: true });
  const logFd = fs.openSync(logPath, "w");
  const child = spawn(
    process.execPath,
    [nextBin, "dev", "--hostname", HOST, "--port", String(PORT)],
    {
      cwd: repo,
      detached: true,
      windowsHide: true,
      stdio: ["ignore", logFd, logFd],
      env: {
        ...process.env,
        PORT: String(PORT),
        NEXT_TELEMETRY_DISABLED: "1",
        ICARUS_VERIFY: "1",
      },
    },
  );
  child.unref();
  fs.closeSync(logFd);

  if (!child.pid) {
    console.error("The dev server process did not start.");
    process.exit(1);
  }

  const state = {
    pid: child.pid,
    port: PORT,
    host: HOST,
    url: URL,
    cwd: repo,
    appVersion: pkg.version,
    startedAt: new Date().toISOString(),
    marker: MARKER,
  };
  fs.writeFileSync(statePath, JSON.stringify(state, null, 2));

  try {
    await waitForReady();
  } catch (err) {
    killTree(child.pid);
    fs.rmSync(statePath, { force: true });
    console.error(err instanceof Error ? err.message : err);
    const log = tailLog();
    if (log) console.error(log);
    process.exit(1);
  }

  console.log("ok");
  console.log(`url=${URL}`);
  console.log(`pid=${child.pid}`);
  console.log(`app=icarus-landing-page@${pkg.version}`);
  console.log(`log=${logPath}`);
  console.log(`artifacts=${artifactsDir}`);
}

async function doctor() {
  const { dir: repo, pkg } = findRepo(scriptDir);
  const state = readState();
  if (!state) fail(`No state file at ${statePath}. Launch first.`);
  if (state.cwd !== repo) {
    fail(`State cwd is ${state.cwd}, this repo is ${repo}.`);
  }
  if (state.port !== PORT || state.url !== URL) {
    fail(`State points at ${state.url}, expected ${URL}.`);
  }
  if (!alive(state.pid)) fail(`Recorded pid ${state.pid} is not running.`);

  const owners = listeningPids(PORT);
  const owned = owners.some((pid) => ownsListener(state.pid, pid));
  if (!owned) {
    fail(
      `Port ${PORT} listeners are [${owners.join(", ") || "none"}], which does not include pid ${state.pid} or a child of it.`,
    );
  }

  const expectedNext = String(pkg.dependencies?.next ?? "");
  const installed = installedNextVersion(repo);
  if (!installed) fail("node_modules/next is missing.");
  if (expectedNext !== installed) {
    fail(
      `Installed next@${installed} does not match package.json dependency ${expectedNext}.`,
    );
  }

  let res;
  let body = "";
  try {
    res = await fetch(`${URL}/`, { redirect: "follow" });
    body = await res.text();
  } catch (err) {
    fail(err instanceof Error ? err.message : String(err));
  }
  if (res.status !== 200) fail(`GET / returned HTTP ${res.status}.`);
  if (!body.includes(MARKER)) fail(`GET / did not include "${MARKER}".`);
  if (!body.includes("Icarus.Automation")) {
    fail("GET / did not include the site name.");
  }

  console.log("ok");
  console.log(`url=${URL}`);
  console.log(`pid=${state.pid}`);
  console.log(`portOwners=${owners.join(",")}`);
  console.log(`app=icarus-landing-page@${pkg.version}`);
  console.log(`next=${installed}`);
  console.log("marker=present");
}

async function cleanup() {
  const state = readState();
  if (!state) {
    console.log("no verification server recorded");
    console.log(`artifacts=${artifactsDir}`);
    return;
  }
  if (alive(state.pid)) {
    const killed = killTree(state.pid);
    if (!killed) {
      console.error(`Could not stop pid ${state.pid}.`);
      process.exit(1);
    }
  }

  const deadline = Date.now() + 8_000;
  let owners = [];
  while (Date.now() < deadline) {
    owners = listeningPids(state.port).filter((pid) =>
      ownsListener(state.pid, pid),
    );
    if (owners.length === 0) break;
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
  if (owners.length > 0) {
    console.error(
      `Port ${state.port} is still held by pid ${owners.join(", ")}. State file kept.`,
    );
    process.exit(1);
  }

  fs.rmSync(statePath, { force: true });
  fs.rmSync(logPath, { force: true });
  if (fs.existsSync(runDir) && fs.readdirSync(runDir).length === 0) {
    fs.rmdirSync(runDir);
  }
  console.log(`stopped pid ${state.pid}`);
  console.log(`artifacts=${artifactsDir}`);
}

const command = process.argv[2];
if (command === "launch") {
  launch().catch((err) => {
    console.error(err);
    process.exit(1);
  });
} else if (command === "doctor") {
  doctor().catch((err) => {
    console.error(err);
    process.exit(1);
  });
} else if (command === "cleanup") {
  cleanup().catch((err) => {
    console.error(err);
    process.exit(1);
  });
} else {
  console.error(
    "Usage: node .cursor/skills/verify-icarus/scripts/verify.mjs <launch|doctor|cleanup>",
  );
  process.exit(1);
}
