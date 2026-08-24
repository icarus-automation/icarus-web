"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { industries, isLive } from "@/content/industries";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { IndustriesPanel } from "@/components/layout/industries-panel";
import { cn } from "@/lib/utils";

/** "/industries/real-estate" → "/industries". A mega-menu trigger stays lit for
 *  every page in its section, not just the one its href points at. */
const sectionRoot = (href: string) => `/${href.split("/")[1] ?? ""}`;

/** Hover-to-open belongs to mice. On touch the first tap would open the panel
 *  and the second would fire whatever ended up under it. */
const canHover = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const headerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Next keeps the layout mounted across routes, so a navigation that did not
  // come from inside the panel — the logotype, a browser Back — would leave it
  // hanging open over the new page. Adjusted during render rather than in an
  // effect: setState in an effect body costs a second commit and the panel
  // would be visible for that frame.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const clearTimers = useCallback(() => {
    if (openTimer.current) clearTimeout(openTimer.current);
    if (closeTimer.current) clearTimeout(closeTimer.current);
    openTimer.current = null;
    closeTimer.current = null;
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  // Intent delays: long enough that crossing the trigger on the way to the CTA
  // doesn't drop a panel over the page, short enough not to feel laggy.
  const hoverOpen = useCallback(() => {
    if (!canHover()) return;
    clearTimers();
    openTimer.current = setTimeout(() => setMenuOpen(true), 120);
  }, [clearTimers]);

  const hoverClose = useCallback(() => {
    if (!canHover()) return;
    clearTimers();
    closeTimer.current = setTimeout(() => setMenuOpen(false), 200);
  }, [clearTimers]);

  // Escape and tap-outside. The mouse gets onMouseLeave and focus gets onBlur,
  // but a touch device wide enough to show the panel (tablet landscape, touch
  // laptop) has neither — without this its only way out is the trigger again.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      triggerRef.current?.focus();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  // Lock page scroll while the drawer is open; close it if the viewport grows to desktop
  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => e.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const drawerRow = (href: string) =>
    cn(
      "flex border-b border-ruling py-4 text-sm font-semibold tracking-[0.2em] uppercase transition-colors",
      isActive(href) ? "text-blueprint-deep" : "text-ink-mid hover:text-ink",
    );

  return (
    <header
      ref={headerRef}
      onMouseLeave={hoverClose}
      // focusout bubbles: tabbing past the last link in the panel closes it.
      onBlur={(e) => {
        if (menuOpen && !e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setMenuOpen(false);
        }
      }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-200",
        // The bar is transparent over the hero. An open panel has to bring the
        // opaque state with it or it hangs off a bar you can see through.
        scrolled || menuOpen
          ? "border-b border-ruling bg-folio"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between sm:h-18">
        {/* The lockup, not the typographic logotype — the wordmark and the
            written name intentionally differ, so the alt text stays empty and
            the accessible name comes from aria-label. Fixed height with `w-auto`:
            the intrinsic 649x240 would otherwise letterbox inside a Next box. */}
        <Link
          href="/"
          className="flex items-center"
          aria-label={`${site.name}, home`}
        >
          <Image
            src="/assets/brand/lockup-ink.png"
            alt=""
            width={649}
            height={240}
            priority
            sizes="110px"
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((item) =>
            item.menu ? (
              // A button, not a link: an element that both navigates and opens
              // a menu has no correct keyboard behaviour. Every destination
              // lives inside the panel.
              <button
                key={item.href}
                ref={triggerRef}
                type="button"
                aria-expanded={menuOpen}
                aria-controls="industries-panel"
                onClick={() => {
                  clearTimers();
                  setMenuOpen((value) => !value);
                }}
                onMouseEnter={hoverOpen}
                className={cn(
                  "flex items-center gap-1.5 rounded-sm px-3.5 py-2 text-sm transition-colors",
                  isActive(sectionRoot(item.href))
                    ? "font-semibold text-blueprint-deep"
                    : cn("text-ink-mid hover:text-ink", menuOpen && "text-ink"),
                )}
              >
                {item.label}
                <ChevronDown
                  aria-hidden
                  className={cn(
                    "size-3.5 transition-transform duration-200",
                    menuOpen && "rotate-180",
                  )}
                />
              </button>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={hoverClose}
                className={cn(
                  "rounded-sm px-3.5 py-2 text-sm transition-colors",
                  isActive(item.href)
                    ? "font-semibold text-blueprint-deep"
                    : "text-ink-mid hover:text-ink",
                )}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden lg:block">
          <Button href={site.cta.href} size="sm" onMouseEnter={hoverClose}>
            {site.cta.label}
          </Button>
        </div>

        <button
          className="flex size-10 items-center justify-center rounded-sm text-ink lg:hidden"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </button>
      </Container>

      {/* Mega-menu. Inside the header, so it inherits z-50 rather than claiming
          a new step on the stacking scale. Height animation carries its own
          reduced-motion guard — the global duration floor doesn't cover layout. */}
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            key="industries-panel"
            id="industries-panel"
            onMouseEnter={clearTimers}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="hidden overflow-hidden lg:block"
          >
            <IndustriesPanel onNavigate={() => setMenuOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Right-side drawer (mobile). z-scale: backdrop 70, panel 80. */}
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              aria-label="Close menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[70] bg-ink/50 lg:hidden"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={reduceMotion ? { opacity: 0 } : { x: "100%" }}
              animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { x: "100%" }}
              transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="fixed inset-y-0 right-0 z-[80] flex w-[82%] max-w-sm flex-col border-l border-ruling bg-folio lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-ruling px-6 py-4">
                <p className="text-xs font-semibold tracking-[0.25em] text-ink uppercase">
                  Menu
                </p>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="flex size-9 items-center justify-center rounded-sm border border-ruling text-ink transition-colors hover:border-ink/40"
                >
                  <X className="size-4" />
                </button>
              </div>

              <nav
                aria-label="Mobile"
                className="flex-1 overflow-y-auto px-6"
              >
                {nav.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.15 + i * 0.05,
                      duration: 0.35,
                      ease: [0.21, 0.47, 0.32, 0.98],
                    }}
                  >
                    {item.menu ? (
                      // A disclosure for a short list is theatre. The label
                      // names the section and the rows under it are the
                      // industries; past roughly six this wants the accordion.
                      <>
                        <p className="pt-5 pb-2 text-xs font-semibold tracking-[0.25em] text-ink-mid/60 uppercase">
                          {item.label}
                        </p>
                        {industries.map((industry) =>
                          isLive(industry) ? (
                            <Link
                              key={industry.slug}
                              href={industry.href}
                              onClick={() => setOpen(false)}
                              className={drawerRow(industry.href)}
                            >
                              {industry.name}
                            </Link>
                          ) : (
                            // No page to route to, so no link. Same row metrics
                            // as its neighbours, dimmed, with the state marked
                            // on the right where a chevron would sit.
                            <p
                              key={industry.slug}
                              className="flex items-center gap-3 border-b border-ruling py-4 text-sm font-semibold tracking-[0.2em] text-ink-mid/45 uppercase"
                            >
                              {industry.name}
                              <span className="ml-auto shrink-0 text-xs tracking-[0.2em] text-ink-mid/50">
                                Soon
                              </span>
                            </p>
                          ),
                        )}
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={drawerRow(item.href)}
                      >
                        {item.label}
                      </Link>
                    )}
                  </motion.div>
                ))}
              </nav>

              <div className="border-t border-ruling p-6">
                <Button
                  href={site.cta.href}
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  {site.cta.label}
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
