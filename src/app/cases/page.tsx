import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { publishedCases } from "@/components/marketing/case-content";
import { CaseFeature } from "@/components/marketing/case-feature";
import { caseTasks } from "@/components/marketing/case-links";
import { applications } from "@/components/marketing/cinematic-content";
import { MarketingShell } from "@/components/marketing/marketing-page";
import s from "@/components/marketing/story.module.css";

export const metadata: Metadata = {
  title: "Cases | Nauvi",
  description: "Bekijk hoe een aanvraag doorloopt tot de nacalculatie en probeer zelf een voorbeeld uit.",
  alternates: { canonical: "/cases" },
  robots: publishedCases.length ? undefined : { index: false, follow: true },
};

export default function CasesPage() {
  return (
    <MarketingShell>
      <div className={s.index}>
        <h1>Cases</h1>
        <p>Wat kan een AI-agent voorbereiden en waar beslist je team? Volg het werk van de eerste mail tot de nacalculatie.</p>
      </div>
      {publishedCases.map(item => item.kind === "estimate"
        ? <CaseFeature key={item.slug} placement="cases" />
        : <div key={item.slug} className={s.index}>
            <span className={s.label}>{item.organisation} · Gemeten resultaat</span>
            <h2><Link href={"/cases/" + item.slug}>{item.title} <ArrowRight size={22} aria-hidden="true" /></Link></h2>
            <p>{item.change}</p>
          </div>)}
      <section className={s.demos}>
        <h2>Probeer een stap zelf.</h2>
        <div>
          {caseTasks.map(slug => {
            const task = applications.find(item => item.slug === slug)!;
            return <Link key={slug} href={"/toepassingen/" + slug}>
              <span className={s.label}>Demo</span>
              <h3>{task.menuLabel} <ArrowRight size={19} aria-hidden="true" /></h3>
              <p>{task.description}</p>
            </Link>;
          })}
        </div>
      </section>
    </MarketingShell>
  );
}
