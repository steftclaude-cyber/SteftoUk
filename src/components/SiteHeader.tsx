"use client";

import Link from "next/link";
import { NavMenu } from "./NavMenu";
import { useRegion } from "./RegionProvider";
import styles from "./SiteHeader.module.css";

// Desktop header (1100px and up): design of www.stefto.com, content of this site. Smaller screens: MobileHeader.

export function SiteHeader() {
  const { region } = useRegion();
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} aria-label="Stefto Global home">
          <img src="/images/stefto-logo.png" alt="" />
          <span>GLOBAL</span>
        </Link>

        <NavMenu region={region} />

        <div className={styles.right}>
          <span className={styles.country}>
            <img src="/images/flag-uk.svg" alt="" />
            UK
          </span>
          <Link href="/contact" className={`btn-3d ${styles.cta}`}>
            Book a call
          </Link>
        </div>
      </div>
    </header>
  );
}
