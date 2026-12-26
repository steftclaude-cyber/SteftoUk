import type { Metadata } from "next";
import { WorldClocks } from "@/components/WorldClocks";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a call with Stefto Global about bookkeeping, VAT, month-end or year-end accounts.",
  alternates: { canonical: "/contact" },
};

const NEXT = [
  ["We talk", "Shaleen Sharma takes the first call and asks what is slowing you down."],
  ["We sign an NDA", "It is signed before we see any of your data."],
  ["You send one month", "Pick the messiest. You judge the result before you commit."],
];

export default function ContactPage() {
  return (
    <>
      <ContactSection page />
      <section className="next-steps">
        <h2>What happens next</h2>
        <ol>
          {NEXT.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <div className="contact-clocks">
          <h2>The time at each end</h2>
          <WorldClocks />
        </div>
      </section>
    </>
  );
}
