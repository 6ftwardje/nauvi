"use client";

import Link from "next/link";
import type { Ref } from "react";
import s from "./cookie-consent.module.css";

const cookieName = "nauvi_cookie_consent_v1";
const maxAge = 180 * 24 * 60 * 60;

export type CookieChoice = "accepted" | "rejected";

export function readCookieChoice(): CookieChoice | null {
  const value = document.cookie.split("; ").find(cookie => cookie.startsWith(cookieName + "="))?.slice(cookieName.length + 1);
  return value === "accepted" || value === "rejected" ? value : null;
}

export function saveCookieChoice(choice: CookieChoice) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${cookieName}=${choice}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`;
}

export function CookieBanner({ headingRef, onChoice }: {
  headingRef: Ref<HTMLHeadingElement>;
  onChoice: (choice: CookieChoice) => void;
}) {
  return (
    <section className={s.banner} aria-labelledby="cookie-title">
      <h2 className={s.title} id="cookie-title" ref={headingRef} tabIndex={-1}>Cookie-instellingen</h2>
      <p>We onthouden je keuze 180 dagen. Met je toestemming laden we de ingebouwde Calendly-agenda wanneer je die opent. Calendly kan daarbij cookies gebruiken.</p>
      <Link className={s.policy} href="/privacy#cookies">Meer over cookies</Link>
      <div className={s.actions}>
        <button type="button" onClick={() => onChoice("rejected")}>Alles weigeren</button>
        <button type="button" onClick={() => onChoice("accepted")}>Alles accepteren</button>
      </div>
    </section>
  );
}
