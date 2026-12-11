"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import s from "./flow-button.module.css";

type FlowButtonProps = {
  text?: string;
  onDark?: boolean;
} & (
  | { href: string; onClick?: never }
  | { href?: never; onClick?: () => void }
);

export function FlowButton({
  text = "Maak je bedrijf toekomstklaar",
  onDark = false,
  href,
  onClick,
}: FlowButtonProps) {
  const appearance = { className: s.button, "data-on-dark": onDark };
  const content = <>
    <ArrowRight className={s.incoming} aria-hidden="true" />
    <span className={s.label}>{text}</span>
    <span className={s.circle} aria-hidden="true" />
    <ArrowRight className={s.outgoing} aria-hidden="true" />
  </>;

  return href !== undefined
    ? <Link href={href} {...appearance}>{content}</Link>
    : <button type="button" onClick={onClick} {...appearance}>{content}</button>;
}
