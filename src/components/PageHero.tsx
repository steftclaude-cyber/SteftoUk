import type { ReactNode } from "react";
import { Rosette } from "./Engraving";

interface PageHeroProps {
  title: string;
  lead: ReactNode;
  background?: string;
  /** light text on a dark background */
  dark?: boolean;
  actions?: ReactNode;
  /** shown on the right */
  visual?: ReactNode;
  /** adds a line pattern with this many petals; leave out on pages that have their own artwork */
  petals?: number;
}

export function PageHero({ title, lead, background = "#14285f", dark = true, actions, visual, petals }: PageHeroProps) {
  return (
    <section className="page-hero" data-dark={dark || undefined} style={{ background }}>
      {petals && (
        <svg className="page-hero-lines" viewBox="-104 -104 208 208" aria-hidden="true">
          <g strokeWidth={1}>
            <Rosette id="hero-rosette" petals={petals} rings={30} />
          </g>
        </svg>
      )}
      <div className="page-hero-inner">
        <div className="page-hero-copy">
          <h1>{title}</h1>
          <p>{lead}</p>
          {actions && <div className="page-hero-actions">{actions}</div>}
        </div>
        {visual && <div className="page-hero-visual">{visual}</div>}
      </div>
    </section>
  );
}
