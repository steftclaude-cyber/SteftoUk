"use client";

import { useRegion } from "./RegionProvider";

/** `only`: numbers of the questions to show; all of them when left out */
export function Faq({ only }: { only?: number[] }) {
  const { data: m } = useRegion();
  const questions = [
    ["Who does the work?", "A bookkeeper or accountant in India prepares it. A second person reviews every file before it reaches you."],
    ["Which software do you use?", `Yours. We work in ${m.soft}, so you share a login and keep your own books.`],
    ["Do you file returns for us?", "We prepare them. You approve, then file or send them on to your client."],
    ["How do you protect client data?", "We sign an NDA before we see any client data."],
    [`What happens in ${m.season}?`, "We add people when you need them and release them when the rush is over."],
    ["What if our bookkeeper is away?", "The team covers leave and sickness, and the process is kept in a written checklist."],
    ["Can we try you first?", "Yes. Send us one month, the messier the better, and judge the result before you commit."],
  ];
  return (
    <section id="faq" className="faq">
      <h2>Questions people ask first</h2>
      <div>
        {(only ? only.map((i) => questions[i]) : questions).map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
