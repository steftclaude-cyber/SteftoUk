"use client";

import Link from "next/link";
import { howSteps } from "@/lib/regions";
import { SERVICE_SLUGS } from "@/lib/services";
import { STEP_PAGES, STEP_SLUGS, stepLists, type StepSlug } from "@/lib/steps";
import { CallToAction } from "./CallToAction";
import { Faq } from "./Faq";
import { ArrowRight } from "./Icons";
import { PageHero } from "./PageHero";
import { useRegion } from "./RegionProvider";
import { StepDocument } from "./StepDocument";

export function StepDetail({ slug }: { slug: StepSlug }) {
  const { region, data: m } = useRegion();
  const index = STEP_SLUGS.indexOf(slug);
  const steps = howSteps(m);
  const page = STEP_PAGES[index];
  const lists = stepLists(region, index);
  const next = index + 1;

  return (
    <>
      <PageHero
        title={steps[index].step}
        lead={steps[index].desc}
        background={page.background}
        dark={page.dark}
        actions={
          <>
            <Link href="/contact" className={`btn-3d ${page.dark ? "btn-3d-light" : ""}`}>
              Start with a trial
            </Link>
            <Link href="/how-it-works" className="text-link">
              All four steps
            </Link>
          </>
        }
        visual={
          <>
            <StepDocument step={index} currency={m.cur} />
            <small>Names and figures are samples.</small>
          </>
        }
      />

      <nav className="step-nav" aria-label="The four steps">
        <ol>
          {steps.map((s, i) => (
            <li key={s.step}>
              <Link href={`/how-it-works/${STEP_SLUGS[i]}`} aria-current={i === index ? "page" : undefined}>
                <b>{i + 1}</b>
                {s.step}
              </Link>
            </li>
          ))}
        </ol>
      </nav>

      <section className="step-lists">
        <h2>{page.heading}</h2>
        <p>{page.note}</p>
        <div>
          {m.services.map((s, i) => (
            <div key={SERVICE_SLUGS[i]} className="step-list">
              <h3>
                <Link href={`/services/${SERVICE_SLUGS[i]}`}>{s.t}</Link>
              </h3>
              <ul>
                {lists[i].map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {next < steps.length && (
          <Link href={`/how-it-works/${STEP_SLUGS[next]}`} className="btn-3d">
            Next step: {steps[next].step} <ArrowRight />
          </Link>
        )}
      </section>

      <Faq only={page.questions} />
      <CallToAction />
    </>
  );
}
