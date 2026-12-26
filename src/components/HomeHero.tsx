"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, TickIcon } from "./Icons";
import { useRegion } from "./RegionProvider";

// Top of the home page: design of www.stefto.com (two slides, person on the right), words of this site.

const SLIDE_MS = 7000;

export function HomeHero() {
  const { uk, data: m } = useRegion();
  const [slide, setSlide] = useState(0);
  const [hover, setHover] = useState(false);
  // choosing a slide by hand stops the automatic change
  const [auto, setAuto] = useState(true);

  const slides = [
    {
      title: `${m.who} accounting and bookkeeping, checked before it reaches you.`,
      note: "Second check in India",
      sub: "You approve the final version",
    },
    {
      title: uk
        ? "Bookkeeping, VAT and year-end accounts, handled by one team."
        : "Bookkeeping, sales tax and month-end close, handled by one team.",
      note: "In the software you use",
      sub: m.soft,
    },
  ];
  const count = slides.length;

  useEffect(() => {
    if (!auto || hover || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setSlide((s) => (s + 1) % count), SLIDE_MS);
    return () => clearInterval(timer);
  }, [auto, hover, count]);

  const current = slides[slide];

  return (
    <section
      className="home-hero"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      <div className="home-hero-inner">
        <div className="home-hero-copy">
          <h1 key={slide}>{current.title}</h1>
          <div className="home-hero-actions">
            <Link href="/contact" className="btn-3d btn-3d-light">
              Start with a trial
            </Link>
            <Link href="/services" className="btn-3d">
              See services <ArrowRight />
            </Link>
          </div>
        </div>

        <div className="home-hero-person">
          <img src="/images/hero-accountant.webp" width={490} height={598} alt="" fetchPriority="high" />
          <p key={slide} className="home-hero-note">
            <i aria-hidden="true">
              <TickIcon />
            </i>
            <span>
              <b>{current.note}</b>
              {current.sub}
            </span>
          </p>
        </div>
      </div>

      <p className="home-hero-since">
        Group established <b>2007</b>
      </p>

      <div className="home-hero-dots" role="group" aria-label="Slides">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Slide ${i + 1} of ${count}`}
            aria-pressed={i === slide}
            onClick={() => {
              setSlide(i);
              setAuto(false);
            }}
          />
        ))}
      </div>
    </section>
  );
}
