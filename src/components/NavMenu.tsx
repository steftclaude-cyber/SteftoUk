"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { flushSync } from "react-dom";
import { LEADERSHIP_TEAM, REGION_DATA, howSteps, type RegionKey } from "@/lib/regions";
import { SERVICE_SLUGS } from "@/lib/services";
import { STEP_SLUGS } from "@/lib/steps";
import styles from "./NavMenu.module.css";

// Desktop menu with one drop-down card, same behaviour as Wapine's header.
// Mouse: hover. Touch: tap. Keyboard: Enter, Space or Down opens, Left/Right moves along, Esc closes.

type MenuKey = "services" | "how" | "about";

const ITEMS: { name: string; menu?: MenuKey; href?: string; path?: string }[] = [
  { name: "Services", menu: "services", path: "/services" },
  { name: "How it works", menu: "how", path: "/how-it-works" },
  { name: "Compare", href: "/how-it-works#compare" },
  { name: "About us", menu: "about", path: "/about" },
];
const MENUS: MenuKey[] = ["services", "how", "about"];

const OPEN_DELAY = 60; // a pointer only passing over the bar opens nothing
const SWITCH_DELAY = 70;
const AIM_DELAY = 350; // moving down: probably on the way to the open card
const CLOSE_DELAY = 120;
const ROLL_UP = 220; // closing time of .drop
const BELOW_HEADER = 64 + 12;

interface PanelItem {
  name: string;
  text: string;
  href: string;
  icon: ReactNode;
}

interface Panel {
  title: string;
  columns: number;
  items: PanelItem[];
  more: { name: string; href: string }[];
  card: { title: string; text: string; link: string; href: string; image?: string };
}

// Order follows REGION_DATA.services, which is the same for both countries
const SERVICE_ICONS = [
  "M4 5a2 2 0 0 1 2-2h14v18H6a2 2 0 0 1-2-2zM4 19a2 2 0 0 1 2-2h14",
  "M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4",
  "M2 6h20v12H2zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 12h.01M18 12h.01",
  "M5 3v18l2.5-1.5L10 21l2-1.5 2 1.5 2.5-1.5L19 21V3zM9 8h6M9 12h6",
  "M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h5",
  "M4 4v16h16M8 16v-4M12 16V8M16 16v-6",
  "M4 8h15l-4-4M20 16H5l4 4",
];

function Icon({ path }: { path: string }) {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

function Arrow() {
  return (
    <svg className={styles.arrow} viewBox="0 0 14 10" width={14} height={10} fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path className={styles.arrowLine} d="M0 5h12" />
      <path className={styles.arrowHead} d="M8.5 1.2 12.3 5 8.5 8.8" />
    </svg>
  );
}

function panelsFor(region: RegionKey): Record<MenuKey, Panel> {
  const m = REGION_DATA[region];
  return {
    services: {
      title: `Services for ${m.who} clients`,
      columns: 3,
      items: m.services.map((s, i) => ({
        name: s.t,
        text: s.d,
        href: `/services/${SERVICE_SLUGS[i]}`,
        icon: <Icon path={SERVICE_ICONS[i]} />,
      })),
      more: [{ name: "See all services", href: "/services" }],
      card: {
        title: "Hand us your messiest month",
        text: "Judge the result before you commit.",
        link: "Book a call",
        href: "/contact",
      },
    },
    how: {
      title: "Four steps, two pairs of eyes",
      columns: 2,
      items: howSteps(m).map((s, i) => ({
        name: s.step,
        text: s.desc,
        href: `/how-it-works/${STEP_SLUGS[i]}`,
        icon: <b>{i + 1}</b>,
      })),
      more: [
        { name: "See how it works", href: "/how-it-works" },
        { name: "Compare with a freelancer or a new hire", href: "/how-it-works#compare" },
      ],
      card: {
        title: "While you sleep, we reconcile",
        text: "Our day in India overlaps with your morning.",
        link: "See the hours",
        href: "/how-it-works#overlap",
      },
    },
    about: {
      title: "The people accountable for your work",
      columns: 2,
      items: LEADERSHIP_TEAM.map((p) => ({
        name: p.name,
        text: p.role,
        href: "/about#people",
        icon: <Icon path="M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21a8 8 0 0 1 16 0" />,
      })),
      more: [
        { name: "Meet the team", href: "/about#people" },
        { name: "About the Stefto Group", href: "/about" },
      ],
      card: {
        title: "Stefto India",
        text: "Serving banks and consumer brands since 2007.",
        link: "Visit stefto.com",
        href: "https://www.stefto.com/",
        image: "/images/stefto-india-site.jpg",
      },
    },
  };
}

function PanelView({ panel }: { panel: Panel }) {
  return (
    <div className={styles.panel}>
      <div className={styles.main}>
        <div className={styles.section} data-rise>
          <p className={styles.title}>{panel.title}</p>
          <ul className={styles.list} style={{ gridTemplateColumns: `repeat(${panel.columns}, minmax(0, 1fr))` }}>
            {panel.items.map((item) => (
              <li key={item.name}>
                <Link href={item.href} className={styles.link}>
                  <span className={styles.icon}>{item.icon}</span>
                  <span className={styles.name}>
                    {item.name}
                    <Arrow />
                  </span>
                  <span className={styles.text}>{item.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.more}>
          {panel.more.map((l) => (
            <Link key={l.name} href={l.href} className={styles.moreLink}>
              {l.name}
              <Arrow />
            </Link>
          ))}
        </div>
      </div>
      <div className={styles.side}>
        <Link href={panel.card.href} className={styles.promo} data-rise>
          {panel.card.image && <img src={panel.card.image} alt="" />}
          <span className={styles.promoBody}>
            <span className={styles.promoTitle}>{panel.card.title}</span>
            <span className={styles.text}>{panel.card.text}</span>
            <span className={styles.promoLink}>
              {panel.card.link}
              <Arrow />
            </span>
          </span>
        </Link>
      </div>
    </div>
  );
}

export function NavMenu({ region }: { region: RegionKey }) {
  const [open, setOpen] = useState<MenuKey | null>(null);
  const [shown, setShown] = useState<MenuKey>("services"); // what the card holds, also while it rolls up
  const [height, setHeight] = useState(0);
  const [scroll, setScroll] = useState(false); // panel taller than the screen
  const [morph, setMorph] = useState(false); // card already visible: move to the new panel

  const root = useRef<HTMLElement>(null);
  const items = useRef<(HTMLElement | null)[]>([]);
  const panes = useRef<Partial<Record<MenuKey, HTMLDivElement | null>>>({});
  const openRef = useRef<MenuKey | null>(null);
  const closedAt = useRef(0);
  const lastY = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const panels = panelsFor(region);
  const pathname = usePathname();

  const show = useCallback((menu: MenuKey) => {
    clearTimeout(timer.current);
    if (openRef.current === menu) return;
    setMorph(openRef.current !== null || Date.now() - closedAt.current < ROLL_UP);
    const panel = panes.current[menu]?.firstElementChild as HTMLElement | null;
    if (panel) panel.style.minHeight = "0"; // measure its own height, not the card's
    const full = panel?.offsetHeight ?? 0;
    if (panel) panel.style.minHeight = "";
    const room = window.innerHeight - BELOW_HEADER;
    setHeight(Math.min(full, room));
    setScroll(full > room);
    panes.current[menu]?.scrollTo(0, 0);
    setShown(menu);
    setOpen(menu);
    openRef.current = menu;
  }, []);

  const close = useCallback(() => {
    clearTimeout(timer.current);
    if (openRef.current) closedAt.current = Date.now();
    openRef.current = null;
    setOpen(null);
  }, []);

  const later = (fn: () => void, ms: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(fn, ms);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    const outside = (e: globalThis.PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("pointerdown", outside);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("resize", close);
    };
  }, [open, close]);

  const enterItem = (e: PointerEvent, index: number) => {
    if (e.pointerType === "touch") return;
    const { menu } = ITEMS[index];
    const wait = !openRef.current ? OPEN_DELAY : e.clientY > lastY.current ? AIM_DELAY : SWITCH_DELAY;
    later(menu ? () => show(menu) : close, wait);
  };

  const clickItem = (e: MouseEvent, menu: MenuKey) => {
    const byMouse = e.detail > 0 && (e.nativeEvent as globalThis.PointerEvent).pointerType !== "touch";
    if (openRef.current === menu && !byMouse) close();
    else show(menu); // hover has opened it already, so a mouse click must not close it
  };

  const links = (menu: MenuKey | null) =>
    menu ? [...(panes.current[menu]?.querySelectorAll<HTMLElement>("a[href]") ?? [])] : [];

  const onKeyDown = (e: KeyboardEvent) => {
    const at = items.current.indexOf(e.target as HTMLElement);
    const current = ITEMS.findIndex((i) => i.menu && i.menu === openRef.current);
    const go = (el?: HTMLElement | null) => {
      if (!el) return;
      e.preventDefault();
      el.focus();
    };
    if (e.key === "Escape" && openRef.current) {
      if (at < 0) go(items.current[current]);
      close();
      return;
    }
    if (at >= 0) {
      const { menu } = ITEMS[at];
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const next = (at + (e.key === "ArrowRight" ? 1 : -1) + ITEMS.length) % ITEMS.length;
        go(items.current[next]);
        if (openRef.current) {
          const nextMenu = ITEMS[next].menu;
          if (nextMenu) show(nextMenu);
          else close();
        }
      } else if (e.key === "ArrowDown" && menu) {
        flushSync(() => show(menu));
        go(links(menu)[0]);
      } else if (e.key === "Tab" && !e.shiftKey && menu && menu === openRef.current) {
        go(links(menu)[0]);
      }
      return;
    }
    const all = links(openRef.current);
    const pos = all.indexOf(e.target as HTMLElement);
    if (pos < 0) return;
    if (e.key === "ArrowDown") go(all[(pos + 1) % all.length]);
    else if (e.key === "ArrowUp") go(all[(pos - 1 + all.length) % all.length]);
    else if (e.key === "Tab" && e.shiftKey && pos === 0) go(items.current[current]);
    else if (e.key === "Tab" && !e.shiftKey && pos === all.length - 1) {
      go(items.current[current + 1]); // after the last item the browser goes on by itself
      close();
    }
  };

  return (
    <nav
      ref={root}
      className={styles.nav}
      aria-label="Main"
      onPointerMove={(e) => {
        lastY.current = e.clientY;
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "touch") later(close, CLOSE_DELAY);
      }}
      onKeyDown={onKeyDown}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) close();
      }}
    >
      <div aria-hidden="true" className={styles.veil} data-open={open ? "" : undefined} />

      {ITEMS.map((item, i) =>
        item.menu ? (
          <button
            key={item.name}
            ref={(el) => {
              items.current[i] = el;
            }}
            type="button"
            className={styles.item}
            data-current={item.path && pathname.startsWith(item.path) ? "" : undefined}
            aria-expanded={open === item.menu}
            aria-controls={`site-menu-${item.menu}`}
            onPointerEnter={(e) => enterItem(e, i)}
            onClick={(e) => clickItem(e, item.menu!)}
          >
            {item.name}
            <svg className={styles.chevron} width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        ) : (
          <Link
            key={item.name}
            ref={(el) => {
              items.current[i] = el;
            }}
            href={item.href!}
            className={styles.item}
            onPointerEnter={(e) => enterItem(e, i)}
          >
            {item.name}
          </Link>
        ),
      )}

      <div
        className={styles.drop}
        data-open={open ? "" : undefined}
        data-morph={morph ? "" : undefined}
        onPointerEnter={(e) => {
          if (e.pointerType !== "touch" && openRef.current) clearTimeout(timer.current);
        }}
      >
        <div className={styles.card} style={{ height }}>
          {MENUS.map((menu, i) => {
            const side = i - MENUS.indexOf(shown);
            return (
              <div
                key={menu}
                id={`site-menu-${menu}`}
                ref={(el) => {
                  panes.current[menu] = el;
                }}
                className={styles.pane}
                data-scroll={scroll && side === 0 ? "" : undefined}
                data-side={side < 0 ? "left" : side > 0 ? "right" : undefined}
                inert={open !== menu}
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest("a")) close();
                }}
              >
                <PanelView panel={panels[menu]} />
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
