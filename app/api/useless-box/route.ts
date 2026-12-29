import { Redis } from "@upstash/redis";

const KEY = "icarus:useless-box:flips";
const MAX_DELTA = 50;

/** Flips one IP may add per minute. A cycle takes two seconds, so one person
 *  tops out near 30. The headroom is for an office sharing an address. */
const FLIPS_PER_MINUTE = 120;

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token =
  process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const redis = url && token ? new Redis({ url, token }) : null;

/**
 * No store, or a store that is down, answers 200 with a null count rather than
 * a 5xx. The browser prints every failed request to the console, and a toy
 * counter being offline is not an error the visitor should be shown. The client
 * reads null as "not recorded" and keeps counting locally.
 */
const unavailable = () => Response.json({ count: null });

export async function GET() {
  if (!redis) return unavailable();
  try {
    return Response.json({ count: (await redis.get<number>(KEY)) ?? 0 });
  } catch (error) {
    console.error("useless-box: read failed", error);
    return unavailable();
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const delta = body?.delta;
  if (!Number.isInteger(delta) || delta < 1 || delta > MAX_DELTA) {
    return Response.json(
      { error: `delta must be an integer from 1 to ${MAX_DELTA}` },
      { status: 400 },
    );
  }
  if (!redis) return unavailable();

  try {
    // The first hop is the visitor: Vercel overwrites this header, so it cannot
    // be spoofed from outside.
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
    const limitKey = `${KEY}:ip:${ip}`;
    const [used] = await redis
      .multi()
      .incrby(limitKey, delta)
      .expire(limitKey, 60, "NX")
      .exec();
    if (used > FLIPS_PER_MINUTE) {
      return Response.json({ error: "Too many flips" }, { status: 429 });
    }

    return Response.json({ count: await redis.incrby(KEY, delta) });
  } catch (error) {
    console.error("useless-box: write failed", error);
    return unavailable();
  }
}
