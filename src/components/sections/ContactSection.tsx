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

  // Service pages link here with ?service=payroll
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
    <section id="contact" className={page ? "contact-page" : undefined} style={{ position: "relative", overflow: "hidden", background: "#0e57a6", color: "#ffffff", padding: "112px 24px" }}>
      {page && <ContactRosette />}
      <div style={{ position: "relative", maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "44px 72px", alignItems: "center" }}>
          <div style={{ flex: "1 1 420px", minWidth: 0 }}>
            <Heading
              style={{
                fontWeight: 800,
                fontSize: "clamp(34px, 4.2vw, 88px)",
                lineHeight: 1.05,
                letterSpacing: "-0.035em",
                margin: 0,
                color: "#ffffff",
                textWrap: "balance",
              }}
            >
              Hand us your messiest month
            </Heading>
            <p style={{ fontSize: 20, margin: "22px 0 24px" }}>
              Judge the result before you commit. Shaleen Sharma leads Stefto Global and will take the first call.
            </p>
            <p style={{ margin: 0 }}>
              <a href={`mailto:${EMAIL}`} style={{ color: "#ffffff", fontWeight: 700 }}>
                {EMAIL}
              </a>
              <br />
              [UK phone number]
              <br />
              [Belfast office address]
            </p>
          </div>

          <div style={{ flex: "1 1 480px", minWidth: 0, background: "#ffffff", borderRadius: 34, padding: 36 }}>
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
                className="btn-3d"
              >
                Book a call
              </button>
              <p role="status" style={{ margin: 0, alignSelf: "center" }}>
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
