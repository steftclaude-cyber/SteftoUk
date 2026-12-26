"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ContactRosette } from "@/components/Engraving";
import { useRegion } from "@/components/RegionProvider";
import { SERVICE_SLUGS } from "@/lib/services";

const EMAIL = "enquiries@stefto.co.uk";

export function ContactSection({ page = false }: { page?: boolean }) {
  const { data: m } = useRegion();
  const Heading = page ? "h1" : "h2";
  const [need, setNeed] = useState<string>(SERVICE_SLUGS[0]);
  const [sent, setSent] = useState("");

  // Service pages link here with ?service=year-end
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("service");
    if (SERVICE_SLUGS.some((slug) => slug === wanted)) setNeed(wanted!);
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const service = m.services[SERVICE_SLUGS.findIndex((slug) => slug === need)]?.t ?? "Something else";
    const lines = [
      `Name: ${form.get("name")}`,
      `Email: ${form.get("email")}`,
      `Company: ${form.get("company") || "-"}`,
      `I need help with: ${service}`,
    ];
    // There is no form service yet, so the visitor's own email app sends the message
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Call request: ${service}`)}&body=${encodeURIComponent(lines.join("\r\n"))}`;
    setSent(`Your email app should open with the details filled in. Press send there, or write to ${EMAIL}.`);
  };

  return (
    <section id="contact" className={`contact-band${page ? " contact-page" : ""}`}>
      {page && <ContactRosette />}
      <div style={{ position: "relative", maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "44px 72px", alignItems: "center" }}>
          <div style={{ flex: "1 1 420px", minWidth: 0 }}>
            <Heading
              style={{
                fontWeight: 800,
                fontSize: "clamp(34px, 4vw, 64px)",
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                margin: 0,
                color: "#ffffff",
                textWrap: "balance",
              }}
            >
              Hand us your messiest month
            </Heading>
            <p style={{ fontSize: "clamp(17px, 1.5vw, 20px)", lineHeight: 1.5, margin: "18px 0 28px", color: "rgba(255, 255, 255, 0.86)" }}>
              Judge the result before you commit.
            </p>

            <div className="contact-host">
              <span className="contact-host-avatar" aria-hidden="true">
                SS
              </span>
              <span>
                <b>Shaleen Sharma</b>
                <span>Leads Stefto Global and will take the first call</span>
              </span>
            </div>

            <ul className="contact-lines">
              <li>
                <span className="contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <rect x={3} y={5} width={18} height={14} rx={2} />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                </span>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <span className="contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                  </svg>
                </span>
                [UK phone number]
              </li>
              <li>
                <span className="contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
                    <circle cx={12} cy={9} r={2.5} />
                  </svg>
                </span>
                [Belfast office address]
              </li>
            </ul>
          </div>

          <div className="contact-form-card">
            <p className="contact-form-title">Tell us about your business</p>
            <form
              onSubmit={handleSubmit}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(min(210px, 100%), 1fr))",
                gap: 16,
                color: "#14285f",
              }}
            >
              <label style={{ fontWeight: 600, fontSize: 15 }}>
                Name
                <input
                  id="f-name"
                  name="name"
                  required
                  autoComplete="name"
                  className="field"
                />
              </label>
              <label style={{ fontWeight: 600, fontSize: 15 }}>
                Work email
                <input
                  id="f-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="field"
                />
              </label>
              <label style={{ fontWeight: 600, fontSize: 15 }}>
                Company
                <input
                  id="f-co"
                  name="company"
                  autoComplete="organization"
                  className="field"
                />
              </label>
              <label style={{ fontWeight: 600, fontSize: 15 }}>
                I need help with
                <select
                  id="f-need"
                  name="need"
                  value={need}
                  onChange={(e) => setNeed(e.target.value)}
                  className="field"
                >
                  {m.services.map((s, i) => (
                    <option key={SERVICE_SLUGS[i]} value={SERVICE_SLUGS[i]}>
                      {s.t}
                    </option>
                  ))}
                  <option value="other">Something else</option>
    </select>
              </label>
              <button
                type="submit"
                className="btn-3d contact-submit"
              >
                Book a call
              </button>
              <p role="status" style={{ gridColumn: "1 / -1", margin: 0, display: sent ? "block" : "none" }}>
                {sent}
              </p>
              <p className="form-note">
                We use these details only to reply to you. See the <Link href="/privacy">privacy notice</Link>.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
