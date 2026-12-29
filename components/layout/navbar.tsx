"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Dialog } from "@base-ui/react/dialog";
import { ChevronDown, Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { industries, isLive } from "@/content/industries";
import { leaseting, leasetingCta, messengerHref } from "@/content/leaseting";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { MessengerIcon } from "@/components/icons/messenger";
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

  // The drawer is mobile only: close it if the viewport grows to desktop.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // The Leaseting page sends visitors to Messenger, not to the calendar, so the
  // navbar button does too.
  const onLeaseting = pathname === `/solutions/${leaseting.slug}`;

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

        {/* On the Leaseting page the button is in the bar on a phone too. The page
            is long, and in the drawer the button would be hidden. */}
        <div className={cn("ml-auto lg:block lg:ml-0", onLeaseting ? "mr-2 lg:mr-0" : "hidden")}>
          {onLeaseting ? (
            <Button
              href={messengerHref}
              size="sm"
              aria-label={leasetingCta.messenger}
              onMouseEnter={hoverClose}
            >
              <MessengerIcon className="size-4" />
              {leasetingCta.messengerShort}
            </Button>
          ) : (
            <Button href={site.cta.href} size="sm" onMouseEnter={hoverClose}>
              {site.cta.label}
            </Button>
          )}
        </div>

        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger
            className="press flex size-10 items-center justify-center rounded-sm text-ink lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </Dialog.Trigger>
          {/* Right-side drawer. Base UI owns the focus trap, focus return,
              Escape and scroll lock. Lenis scrolls the page from script and
              ignores that lock, hence `data-lenis-prevent`.
              z-scale: backdrop 70, panel 80. */}
          <Dialog.Portal data-lenis-prevent>
            <Dialog.Backdrop className="fixed inset-0 z-[70] bg-ink/50 transition-opacity duration-250 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
            <Dialog.Viewport className="fixed inset-0 z-[80]">
              <Dialog.Popup className="absolute inset-y-0 right-0 flex w-[82%] max-w-sm flex-col border-l border-ruling bg-folio transition-transform duration-400 ease-[cubic-bezier(0.21,0.47,0.32,0.98)] data-[ending-style]:translate-x-full data-[starting-style]:translate-x-full">
                <div className="flex items-center justify-between border-b border-ruling px-6 py-4">
                  <Dialog.Title className="text-xs font-semibold tracking-[0.25em] text-ink uppercase">
                    Menu
                  </Dialog.Title>
                  <Dialog.Close
                    aria-label="Close menu"
                    className="flex size-9 items-center justify-center rounded-sm border border-ruling text-ink press hover:border-ink/40"
                  >
                    <X className="size-4" />
                  </Dialog.Close>
                </div>

                <nav
                  aria-label="Mobile"
                  className="flex-1 overflow-y-auto px-6"
                >
                  {nav.map((item) => (
                    <div key={item.href}>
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
                    </div>
                  ))}
                </nav>

                <div className="border-t border-ruling p-6">
                  <Button
                    href={onLeaseting ? messengerHref : site.cta.href}
                    className="w-full"
                    onClick={() => setOpen(false)}
                  >
                    {onLeaseting && <MessengerIcon className="size-4" />}
                    {onLeaseting ? leasetingCta.messenger : site.cta.label}
                  </Button>
                </div>
              </Dialog.Popup>
            </Dialog.Viewport>
          </Dialog.Portal>
        </Dialog.Root>
      </Container>

      {/* Mega-menu. Inside the header, so it inherits z-50 rather than claiming
          a new step on the stacking scale. MotionConfig in the root provider
          drops the height animation under reduced motion. */}
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            key="industries-panel"
            id="industries-panel"
            onMouseEnter={clearTimers}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="hidden overflow-hidden lg:block"
          >
            <IndustriesPanel onNavigate={() => setMenuOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
