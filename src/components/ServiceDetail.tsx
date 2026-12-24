"use client";

import Link from "next/link";
import { SERVICE_DETAILS, SERVICE_SLUGS, SERVICE_THEMES, type ServiceSlug } from "@/lib/services";
import { CallToAction } from "./CallToAction";
import { ArrowRight, TickIcon } from "./Icons";
import { PageHero } from "./PageHero";
import { useRegion } from "./RegionProvider";
import { ServicePanel } from "./ServicePanel";

export function ServiceDetail({ slug }: { slug: ServiceSlug }) {
  const { region, data: m } = useRegion();
  const index = SERVICE_SLUGS.indexOf(slug);
  const service = m.services[index];
  const detail = SERVICE_DETAILS[region][index];
  const theme = SERVICE_THEMES[index];
  const contact = `/contact?service=${slug}`;
  const others = [1, 2, 3].map((n) => (index + n) % SERVICE_SLUGS.length);

  return (
    <>
      <PageHero
        title={service.t}
        lead={service.d}
        background={theme.background}
        dark={theme.dark}
        petals={5 + index * 2}
        actions={
          <>
            <Link href={contact} className={`btn-3d ${theme.dark ? "btn-3d-light" : ""}`}>
              Book a call
            </Link>
            <Link href="/services" className="text-link">
              All services
            </Link>
          </>
        }
        visual={
          <>
            <ServicePanel index={index} region={m} />
            <small>Names and figures are samples.</small>
          </>
        }
      />

      <section className="exchange">
        <div className="exchange-side">
          <h2>You send</h2>
          <ul>
            {detail.send.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <div className="exchange-work">
          <h2>We do</h2>
          <ol>
            {detail.work.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
        </div>
        <div className="exchange-side">
          <h2>You get</h2>
          <ul className="ticks">
            {detail.receive.map((t) => (
              <li key={t}>
                <TickIcon />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="exchange-note">
          Nothing is filed until you approve it. <Link href="/how-it-works">See how the work moves</Link>
        </p>
      </section>

      <section className="next-services">
        <h2>Often taken together</h2>
        <div>
          {others.map((i) => (
            <Link
              key={SERVICE_SLUGS[i]}
              href={`/services/${SERVICE_SLUGS[i]}`}
              style={{ background: SERVICE_THEMES[i].background, color: SERVICE_THEMES[i].dark ? "#ffffff" : "#14285f" }}
            >
              <b>{m.services[i].t}</b>
              <span>{m.services[i].d}</span>
              <ArrowRight size={22} />
            </Link>
          ))}
        </div>
      </section>

      <CallToAction href={contact} />
    </>
  );
}
