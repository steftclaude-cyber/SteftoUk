import { GROUP_CAPABILITIES } from "@/lib/regions";

export function GroupSection() {
  return (
    <section id="group" style={{ background: "#14285f", color: "#ffffff", padding: "112px 24px", overflow: "hidden" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <b
          aria-hidden="true"
          style={{
            display: "block",
            fontSize: "clamp(110px, 25vw, 370px)",
            fontWeight: 800,
            lineHeight: 0.8,
            letterSpacing: "-0.08em",
            marginLeft: "-0.05em",
          }}
        >
          2,200+
        </b>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "48px 72px", alignItems: "center", marginTop: 56 }}>
          <div style={{ flex: "1 1 440px", minWidth: 0 }}>
            <h2
              style={{
                fontWeight: 800,
                fontSize: "clamp(34px, 4.2vw, 60px)",
                lineHeight: 1.05,
                letterSpacing: "-0.035em",
                margin: 0,
                color: "#ffffff",
                textWrap: "balance",
              }}
            >
              people stand behind Stefto Global
            </h2>
            <p style={{ fontSize: 20, color: "#c9d5ee", margin: "20px 0 32px", maxWidth: 520 }}>
              The group has served Indian banks, NBFCs and consumer brands since 2007, from 11+ offices and for 25+ clients.
            </p>
            <a
              href="https://www.stefto.com/"
              className="btn-3d btn-3d-light"
            >
              <img src="/images/flag-india.svg" alt="" style={{ width: 30, height: 20, objectFit: "cover", display: "block", borderRadius: 3, flex: "none" }} />
              Visit stefto.com
            </a>
          </div>
          <div style={{ flex: "1 1 560px", minWidth: 0 }}>
            <a
              href="https://www.stefto.com/"
              aria-label="Open the Stefto India website"
              style={{
                display: "block",
                borderRadius: 22,
                overflow: "hidden",
                background: "#ffffff",
                boxShadow: "0 34px 80px rgba(3,10,32,0.42)",
              }}
            >
              <span style={{ display: "flex", gap: 7, alignItems: "center", padding: "11px 16px", color: "#46536f", fontSize: 13 }}>
                <i style={{ width: 11, height: 11, borderRadius: "50%", background: "#dd222d" }} />
                <i style={{ width: 11, height: 11, borderRadius: "50%", background: "#c3cee0" }} />
                <i style={{ width: 11, height: 11, borderRadius: "50%", background: "#0e57a6" }} />
                <span style={{ marginLeft: 10 }}>stefto.com</span>
              </span>
              <img
                src="/images/stefto-india-site.jpg"
                alt="The Stefto India website home page"
                style={{ display: "block", width: "100%" }}
              />
            </a>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))",
            gap: "0 40px",
            marginTop: 64,
          }}
        >
          {GROUP_CAPABILITIES.map((cap) => (
            <div key={cap.title} style={{ borderTop: "1px solid #3a4f86", padding: "20px 0" }}>
              <b style={{ fontSize: 19 }}>{cap.title}</b>
              <br />
              <span style={{ color: "#c9d5ee" }}>{cap.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
