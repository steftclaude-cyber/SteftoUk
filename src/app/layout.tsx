import type { Metadata } from "next";
import localFont from "next/font/local";
import { MobileHeader } from "@/components/MobileHeader";
import { RegionProvider } from "@/components/RegionProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const plusJakartaSans = localFont({
  src: "../fonts/plus-jakarta-sans-latin.woff2",
  weight: "200 800",
  style: "normal",
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Stefto Global | Accounting and bookkeeping for UK and US firms",
    template: "%s | Stefto Global",
  },
  description:
    "Your UK and US accounting and bookkeeping, sorted by a team in India and checked before it reaches you.",
  openGraph: { siteName: "Stefto Global", type: "website", images: ["/images/stefto-logo.png"] },
  icons: { icon: "/images/stefto-logo.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <RegionProvider>
          <SiteHeader />
          <MobileHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </RegionProvider>
      </body>
    </html>
  );
}
