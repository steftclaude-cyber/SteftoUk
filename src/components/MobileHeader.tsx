"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { REGION_DATA, howSteps, type RegionKey } from "@/lib/regions";
import { SERVICE_SLUGS } from "@/lib/services";
import { STEP_SLUGS } from "@/lib/steps";
import { useRegion } from "./RegionProvider";
import styles from "./MobileHeader.module.css";

// Phone and tablet header (below 1100px), same layout and motion as Wapine's mobile menu.

const LINKS = [
  { label: "Compare", href: "/how-it-works#compare" },
  { label: "About us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

type SubMenu = "services" | "how";

function Chevron({ left = false }: { left?: boolean }) {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={left ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"} />
    </svg>
  );
}

function Logo() {
  return (
    <>
      <img src="/images/stefto-logo.png" alt="" className={styles.logoImg} />
      <span className={styles.logoText}>GLOBAL</span>
    </>
  );
}

export function MobileHeader() {
  const { region } = useRegion();
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<SubMenu | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const openBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const subBtn = useRef<HTMLButtonElement | null>(null); // the row that opened the sub menu
  const backBtn = useRef<HTMLButtonElement>(null);

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page behind the menu; close it if the window grows to desktop size.
  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => setSub(null), 300);
      return () => clearTimeout(t);
    }
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    closeBtn.current?.focus({ preventScroll: true });
    const desktop = window.matchMedia("(min-width: 1100px)");
    const onDesktop = () => desktop.matches && setOpen(false);
    desktop.addEventListener("change", onDesktop);
    return () => {
      root.style.overflow = previous;
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const dismiss = () => {
    setOpen(false);
    requestAnimationFrame(() => openBtn.current?.focus({ preventScroll: true }));
  };

  const showSub = (menu: SubMenu, button: HTMLButtonElement) => {
    subBtn.current = button;
    setSub(menu);
    requestAnimationFrame(() => backBtn.current?.focus({ preventScroll: true }));
  };

  const hideSub = () => {
    setSub(null);
    requestAnimationFrame(() => subBtn.current?.focus({ preventScroll: true }));
  };

  return (
    <div className={styles.root}>
      <header className={styles.bar} data-scrolled={scrolled || undefined} inert={open}>
        <Link href="/" className={styles.logoLink} aria-label="Stefto Global home">
          <Logo />
        </Link>
        <button
          ref={openBtn}
          type="button"
          className={styles.toggle}
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Open menu"
        >
          <span className={styles.lines} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </header>

      <div
        id="mobile-menu"
        className={styles.overlay}
        data-open={open || undefined}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        onKeyDown={(e) => {
          if (e.key !== "Escape") return;
          if (sub) hideSub();
          else dismiss();
        }}
      >
        <div className={styles.topBar}>
          <div className={styles.topLeft}>
            <Link
              href="/"
              className={styles.logoLink}
              onClick={closeMenu}
              data-hidden={sub ? true : undefined}
              inert={sub !== null}
              aria-label="Stefto Global home"
            >
              <Logo />
            </Link>
            <button
              ref={backBtn}
              type="button"
              className={styles.back}
              onClick={hideSub}
              data-visible={sub ? true : undefined}
              inert={!sub}
            >
              <Chevron left />
              Back
            </button>
          </div>
          <button
            ref={closeBtn}
            type="button"
            className={styles.toggle}
            data-close
            onClick={dismiss}
            aria-label="Close menu"
          >
            <span className={styles.lines} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>

        <div className={styles.viewport}>
          <nav className={styles.primary} data-away={sub ? true : undefined} inert={sub !== null} aria-label="Mobile">
            <button type="button" className={styles.row} onClick={(e) => showSub("services", e.currentTarget)}>
              Services
              <Chevron />
            </button>
            <button type="button" className={styles.row} onClick={(e) => showSub("how", e.currentTarget)}>
              How it works
              <Chevron />
            </button>
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={styles.row} onClick={closeMenu}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className={styles.sub} data-open={sub === "services" || undefined} inert={sub !== "services"}>
            <Link href="/services" className={styles.subTitle} onClick={closeMenu}>
              All services
            </Link>
            {REGION_DATA[region].services.map((s, i) => (
              <Link key={s.t} href={`/services/${SERVICE_SLUGS[i]}`} className={styles.subLink} onClick={closeMenu}>
                <span>{s.t}</span>
                <small>{s.d}</small>
              </Link>
            ))}
          </div>

          <div className={styles.sub} data-open={sub === "how" || undefined} inert={sub !== "how"}>
            <Link href="/how-it-works" className={styles.subTitle} onClick={closeMenu}>
              All four steps
            </Link>
            {howSteps(REGION_DATA[region]).map((s, i) => (
              <Link key={s.step} href={`/how-it-works/${STEP_SLUGS[i]}`} className={styles.subLink} onClick={closeMenu}>
                <span>
                  {i + 1}. {s.step}
                </span>
                <small>{s.desc}</small>
              </Link>
            ))}
          </div>
        </div>

        <div className={styles.foot}>
          <Link href="/contact" className={`btn-3d ${styles.cta}`} onClick={closeMenu}>
            Book a call
            <Chevron />
          </Link>
        </div>
      </div>
    </div>
  );
}
