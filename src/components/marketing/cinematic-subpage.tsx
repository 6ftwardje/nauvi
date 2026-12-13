import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { ApplicationDemoHero, TimeSummary } from "./application-demo";
import { StructuredApplicationExample } from "./application-examples";
import { applicationCategories, applications, photos, processSteps } from "./cinematic-content";
import { ApplicationCard } from "./cinematic-home";
import { MarketingShell } from "./marketing-page";
import { QuoteExample } from "./quote-example";
import quoteStyles from "./quote-example.module.css";
import { marketingConfig } from "./site-config";
import { SiteReportExample } from "./site-report-example";
import s from "./cinematic.module.css";

function directoryImageSizes(first: boolean, category: string) {
  const mobile = "(max-width: 580px) calc(100vw - 44px)";
  if (category === "werf") return `${mobile}, (max-width: 1059px) 46vw, (max-width: 1310px) 23vw, 290px`;
  return `${mobile}, (max-width: 900px) ${first ? 92 : 46}vw, (max-width: 1310px) 30vw, 391px`;
}

const quoteImageSizes = "(max-width: 590px) calc(100vw - 44px), (max-width: 800px) 93vw, (max-width: 1280px) 48vw, 592px";

export function MarketingIntro({ title, description, image, back, children }: {
  title: string;
  description: string;
  image?: string;
  back?: { href: string; label: string };
  children?: ReactNode;
}) {
  return (
    <>
      <div className={s.subpageIntro}>
        {back && <Link className={s.breadcrumb} href={back.href}><ArrowLeft size={14} aria-hidden="true" />{back.label}</Link>}
        <h1>{title}</h1>
        <p>{description}</p>
        {children}
      </div>
      {image && <img className={s.subpagePhoto} src={image} alt="" fetchPriority="high" />}
    </>
  );
}

export function ProcessPage() {
  return (
    <MarketingShell>
      <MarketingIntro title="Eén taak om mee te beginnen." description="Samen kiezen we terugkerend werk dat je team tijd kost. Daarna bouwen we een agent die de taak volgens jullie afspraken uitvoert." image={photos.team} />
      <section className={s.detailSection} id="advies" aria-labelledby="steps-heading">
        <div>
          <h2 id="steps-heading">Van eerste gesprek tot eerste automatisering.</h2>
          <p>We spreken per taak af wat de agent doet, welk werk je team nakijkt en wat het kost.</p>
          <Link className={s.darkButton} href="/toepassingen">Bekijk de toepassingen <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
        <ol>
          {processSteps.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
      </section>
    </MarketingShell>
  );
}

export function ApplicationsPage() {
  return (
    <MarketingShell>
      <div className={s.directoryIntro}>
        <MarketingIntro title="AI voor bouwbedrijven" description="Ontdek tien taken die Nauvi kan overnemen. De tijden hieronder zijn voorbeelden. Kies een taak en bereken de tijdwinst voor je eigen team.">
          <nav aria-label="Kies een categorie">
            {applicationCategories.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
        </MarketingIntro>
      </div>
      <div className={s.applicationDirectory}>
        {applicationCategories.map(({ label, id }) => (
          <section id={id} key={id} aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`}>{label}</h2>
            <div className={s.directoryGrid}>
              {applications.filter(application => application.category === label).map((application, index) => (
                <ApplicationCard
                  key={application.slug}
                  application={application}
                  sizes={directoryImageSizes(index === 0, id)}
                  eager={id === "aanvragen"}
                >
                  <TimeSummary slug={application.slug} />
                </ApplicationCard>
              ))}
            </div>
          </section>
        ))}
        <section className={s.directoryLinks} aria-labelledby="applications-examples">
          <h2 id="applications-examples">Zelf aan de slag</h2>
          <p>Download een Word-sjabloon voor je volgende werfrondgang of reken een offerte na in Excel.</p>
          <div>
            <Link className={s.darkButton} href="/toepassingen/werfverslagen-maken#voorbeeld">Bekijk een ingevuld werfverslag <ArrowRight size={15} aria-hidden="true" /></Link>
            <Link className={s.darkButton} href="/toepassingen/offertes-voorbereiden#voorbeeld">Bekijk de conceptofferte <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </section>
      </div>
    </MarketingShell>
  );
}

export function ApplicationDetail({ application }: { application: typeof applications[number] }) {
  const { slug } = application;
  const quote = slug === "offertes-voorbereiden";

  return (
    <MarketingShell>
      <ApplicationDemoHero
        {...application}
        className={quote ? quoteStyles.hero : undefined}
        imageSizes={quote ? quoteImageSizes : undefined}
      />
      {slug === "werfverslagen-maken"
        ? <SiteReportExample related={{ href: "/toepassingen/offertes-voorbereiden#voorbeeld", label: "Bekijk het offertevoorbeeld" }} />
        : slug === "offertes-voorbereiden"
          ? <QuoteExample />
          : <StructuredApplicationExample slug={slug} />}
    </MarketingShell>
  );
}

export function AboutPage() {
  return (
    <MarketingShell>
      <MarketingIntro title="Gebouwd voor teams die het werk kennen." description="Nauvi helpt kmo’s om hun bedrijfskennis vast te leggen en AI-agents aan het werk te zetten." image={photos.team} />
      <section className={s.detailSection} aria-labelledby="meet-heading">
        <div><h2 id="meet-heading">Maak kennis met Nauvi.</h2></div>
        <div>
          <p>Tijdens de kennismaking bespreek je met {marketingConfig.hostName} welke taak je uit handen wilt geven en welke afspraken daarvoor belangrijk zijn.</p>
          <Link className={s.darkButton} href="/contact">Naar contact <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
      </section>
    </MarketingShell>
  );
}
