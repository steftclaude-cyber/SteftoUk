import Link from "next/link";

export function CallToAction({ href = "/contact" }: { href?: string }) {
  return (
    <section className="cta-band">
      <div>
        <h2>Hand us your messiest month</h2>
        <p>Judge the result before you commit.</p>
        <Link href={href} className="btn-3d btn-3d-light">
          Book a call
        </Link>
      </div>
    </section>
  );
}
