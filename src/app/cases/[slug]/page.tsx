import { SpanplafondsCase } from "@/components/marketing/spanplafonds-case";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getVisibleCases, publishedCases } from "@/components/marketing/case-content";
import { MarketingIntro } from "@/components/marketing/cinematic-subpage";
import { MarketingShell } from "@/components/marketing/marketing-page";
import styles from "@/components/marketing/cases.module.css";
import cinematic from "@/components/marketing/cinematic.module.css";

type CasePageProps = { params: Promise<{ slug: string }> };

async function getCase(params: CasePageProps["params"]) {
  const { slug } = await params;
  return getVisibleCases().find(item => item.slug === slug) ?? notFound();
}

export function generateStaticParams() {
  return publishedCases.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CasePageProps): Promise<Metadata> {
  const item = await getCase(params);
  return {
    title: `${item.title} | Nauvi`,
    description: item.change,
    alternates: { canonical: `/cases/${item.slug}` },
    openGraph: item.kind === "estimate" ? {
      title: item.title + " · Spanplafonds | Nauvi",
      description: item.change,
      url: item.href,
      type: "article",
      locale: "nl_BE",
      images: [{ url: item.shareImage, alt: "Van aanvraag tot marge · Nauvi" }],
    } : undefined,
    robots: item.status === "preview" ? { index: false, follow: false } : undefined,
  };
}

export default async function CasePage({ params }: CasePageProps) {
  const item = await getCase(params);
  if (item.kind === "estimate") return <MarketingShell><SpanplafondsCase /></MarketingShell>;
  const preview = item.status === "preview";

  return (
    <MarketingShell>
      <article>
        <MarketingIntro
          title={item.title}
          description={item.change}
          image={item.image}
          back={{ href: "/cases", label: "Alle klantcases" }}
        >
          <div className={styles.introMeta}>
            <strong>{item.organisation}</strong>
            {preview && <span>Lokale preview met een fictief bouwbedrijf</span>}
          </div>
        </MarketingIntro>
        <div className={item.image ? `${styles.story} ${styles.storyWithImage}` : styles.story}>
          <section aria-labelledby="case-before">
            <h2 id="case-before">Hoe het vroeger liep</h2>
            <p>{item.previousWorkflow}</p>
          </section>
          <section aria-labelledby="case-solution">
            <h2 id="case-solution">{preview ? "Wat de agent voorbereidt" : "Wat Nauvi bouwde"}</h2>
            <p>{item.solution}</p>
          </section>
          <section aria-labelledby="case-daily">
            <h2 id="case-daily">Wat verandert in de praktijk</h2>
            <p>{item.dailyWorkflow}</p>
          </section>
          <section aria-labelledby="case-result">
            <h2 id="case-result">{preview ? "Wat het voorbeeld laat zien" : "Het resultaat"}</h2>
            <div>
              <p>{item.result.description}</p>
              <p>{item.result.basis}</p>
              {item.result.source && (
                <Link className={styles.source} href={item.result.source.href}>
                  {item.result.source.label} <ArrowRight size={15} aria-hidden="true" />
                </Link>
              )}
              {item.testimonial && (
                <figure>
                  <blockquote><p>{item.testimonial.quote}</p></blockquote>
                  <figcaption>{item.testimonial.attribution}</figcaption>
                </figure>
              )}
            </div>
          </section>
          <section aria-labelledby="case-next">
            <h2 id="case-next">Een vergelijkbaar proces?</h2>
            <div>
              <p>{item.nextStep}</p>
              <Link className={cinematic.darkButton} href="/contact">
                Bespreek jouw proces <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </article>
    </MarketingShell>
  );
}
