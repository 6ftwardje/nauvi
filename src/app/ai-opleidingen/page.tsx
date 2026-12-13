import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, FileText, Mail } from "lucide-react";
import { photos } from "@/components/marketing/cinematic-content";
import { MarketingShell } from "@/components/marketing/marketing-page";
import { FlowButton } from "@/components/ui/flow-button";
import example from "@/components/marketing/application-examples.module.css";
import shared from "@/components/marketing/cinematic.module.css";
import s from "./training.module.css";

export const metadata: Metadata = {
  title: "Praktische AI-opleidingen voor bedrijven | Nauvi",
  description: "Leer met je team AI gebruiken om aanvragen te verwerken, offertes voor te bereiden en klanten op te volgen. Oefen met herkenbare taken en kijk elk concept zelf na.",
  alternates: { canonical: "/ai-opleidingen" },
};

export default function AITrainingPage() {
  return (
    <MarketingShell>
      <section className={`${example.hero} ${example.demoHero} ${s.hero}`} aria-labelledby="training-title">
        <div className={example.heroCopy}>
          <Link className={`${shared.breadcrumb} ${example.backLink}`} href="/#services">
            <ArrowLeft size={14} aria-hidden="true" /> Onze diensten
          </Link>
          <h1 id="training-title">AI-opleidingen voor je team</h1>
          <p>Leer met AI werken aan taken die elke week terugkomen. Je team maakt een eerste concept en oefent hoe het dat zelf nakijkt en verbetert.</p>
          <a className={shared.darkButton} href="#oefening">
            Bekijk een oefening <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
        <div className={example.heroImage}>
          <Image
            className={s.teamPhoto}
            src={photos.team}
            alt=""
            fill
            sizes="(max-width: 800px) 92vw, (max-width: 1320px) 44vw, 560px"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </section>

      <section className={`${shared.detailSection} ${s.learning}`} aria-labelledby="training-team">
        <div>
          <h2 id="training-team">Voor teams met terugkerend werk</h2>
          <p>Voor kmo’s waar collega’s aanvragen verwerken, offertes voorbereiden of klanten opvolgen. Ook collega’s die voor het eerst met AI werken, kunnen meedoen.</p>
        </div>
        <div className={s.learningOutcomes}>
          <div>
            <h3>Wie je begeleidt</h3>
            <p>Een begeleider van Nauvi loopt de taak samen met jullie door. Neem een geanonimiseerde klantmail en een goed antwoord mee. Zo kunnen jullie de oefening toetsen aan de eigen toon en werkafspraken.</p>
          </div>
          <div>
            <h3>Wat je oefent</h3>
            <p>Je kiest een taak uit je eigen werkwijze. Je schrijft een duidelijke instructie, beslist welke gegevens je mag delen en stuurt een eerste antwoord bij.</p>
          </div>
          <div>
            <h3>Wat je daarna zelf kunt</h3>
            <p>Je team kan die instructie opnieuw gebruiken en aanpassen aan een nieuw dossier. Collega’s weten welke feiten en formuleringen ze moeten controleren en wanneer ze iets zelf moeten uitzoeken.</p>
          </div>
        </div>
      </section>

      <section className={`${example.example} ${s.exercise}`} id="oefening" aria-labelledby="training-exercise">
        <div className={example.intro}>
          <h2 id="training-exercise">Van klantvraag naar antwoord</h2>
          <p>In deze voorbeeldoefening vraagt een klant per mail om een plaatsbezoek. Je geeft AI de relevante gegevens en vraagt om een kort concept in de toon van je bedrijf.</p>
        </div>

        <div className={`${example.sources} ${s.messages}`}>
          <article className={s.message}>
            <h3><Mail size={18} aria-hidden="true" /> Klantvraag</h3>
            <blockquote>Dag, kunnen jullie volgende week langskomen om drie ramen op de eerste verdieping op te meten?</blockquote>
            <p>Geef mee wat je al weet. Vraag om de ontbrekende gegevens op te vragen en laat de datum van het plaatsbezoek open tot de planning is nagekeken.</p>
          </article>
          <article className={`${s.message} ${s.draft}`}>
            <h3><FileText size={18} aria-hidden="true" /> Conceptantwoord</h3>
            <blockquote>
              Dag, bedankt voor je aanvraag om drie ramen op de eerste verdieping op te meten. In welke gemeente ligt de woning? Laat je ook weten welke dagen volgende week voor jou passen? Dan kijken we in onze planning en stellen we een moment voor.
            </blockquote>
          </article>
        </div>

        <div className={s.review}>
          <h3>Wat je vóór verzending nakijkt</h3>
          <ul>
            <li>Vergelijk het aantal ramen en de verdieping met de oorspronkelijke aanvraag.</li>
            <li>Kijk in de planning voor je een datum toezegt. Haal onbevestigde beloften uit het antwoord.</li>
            <li>Stem de aanspreking af op de klant en vraag alleen de gegevens die je nodig hebt voor de volgende stap.</li>
          </ul>
        </div>
      </section>

      <section className={`${shared.detailSection} ${s.closing}`} aria-labelledby="training-contact">
        <h2 id="training-contact">Welke taak wil je team oefenen?</h2>
        <div>
          <p>Vertel wie wil meedoen en welke taak vaak terugkomt. Samen bekijken we welke oefening bij jullie werk past.</p>
          <FlowButton href="/contact?onderwerp=AI-opleiding" text="Bespreek een opleiding" />
        </div>
      </section>
    </MarketingShell>
  );
}
