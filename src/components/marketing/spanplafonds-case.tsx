import { readFileSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ArrowDown, ArrowRight, Plus } from "lucide-react";
import { FlowButton } from "@/components/ui/flow-button";
import { CaseFilm } from "./case-film";
import { caseTasks, chapters, spanplafonds } from "./case-links";
import { applications } from "./cinematic-content";
import s from "./story.module.css";

const story = [
  ["De mail en het plan", "De verkoper zoekt het plan tussen de mails, maakt een map en typt de klantgegevens opnieuw over. In de film bepaalt de werfgemeente wie de aanvraag krijgt. Mail, plan en klantfiche komen meteen bij dezelfde verkoper terecht."],
  ["Zes spots erbij", "Zeven ruimtes op het grondplan zijn samen 136 m². Tijdens het werfbezoek vraagt de klant zes extra inbouwspots. De verkoper spreekt die afspraak in. Bij de conceptofferte kan hij elke maat op het plan nakijken, de werfnota openen en de prijzen controleren. Hij beslist wanneer hij verstuurt."],
  ["Na de plaatsing", "De uren en kilometers uit de voertuigregistratie tellen mee voor de nacalculatie. De marge op deze fictieve werf komt uit op 32% bij een streefdoel van 40%. Het team kan uitzoeken waar het verschil zit voor het een volgende offerte maakt."],
];

const estimates = [
  ["Offertes", 400],
  ["E-mails", 115],
  ["Nacalculatie", 110],
  ["Dossiers", 100],
  ["Lonen", 48],
] as const;
const total = estimates.reduce((sum, [, hours]) => sum + hours, 0);

// Render a readable alternative from the same captions as the player.
function Transcript() {
  const vtt = readFileSync(path.join(process.cwd(), "public", spanplafonds.subtitles), "utf8");
  const cues = vtt.trim().split(/\r?\n\r?\n/).slice(1).map(block => {
    const [range, ...lines] = block.split(/\r?\n/);
    const [minutes, seconds] = range.split(" --> ")[0].split(":").map(Number);
    return { start: minutes * 60 + seconds, text: lines.join(" ") };
  });
  return (
    <details className={s.transcript}>
      <summary>Lees de volledige tekst van de film <Plus size={19} aria-hidden="true" /></summary>
      {chapters.map(({ id, start, label }, index) => (
        <div key={id}>
          <h3>{label}</h3>
          <p>{cues.filter(cue => cue.start >= start && cue.start < (chapters[index + 1]?.start ?? Infinity)).map(cue => cue.text).join(" ")}</p>
        </div>
      ))}
    </details>
  );
}

export function SpanplafondsCase() {
  return (
    <article>
      <section className={s.hero} aria-labelledby="case-title">
        <div className={s.lead}>
          <div className={s.crumb}><Link href="/cases">Cases</Link><span>/</span>Spanplafonds</div>
          <h1 id="case-title">Van aanvraag<br />tot <em>marge.</em></h1>
          <p>Zeven ruimtes op het plan. Zes extra spots in de werfnota. Hoe krijgt de verkoper alles op één offerte?</p>
          <a className={s.more} href="#raming">Bekijk de raming <ArrowDown size={17} aria-hidden="true" /></a>
        </div>
        <CaseFilm />
        <Transcript />
      </section>
      <section className={s.linen} aria-labelledby="story-title">
        <div className={s.split}>
          <div>
            <span className={s.label}>De voorbeeldwerf</span>
            <h2 id="story-title">Van de eerste mail tot de laatste kilometer.</h2>
          </div>
          <div className={s.steps}>
            {story.map(([title, copy], index) => {
              const slug = caseTasks[index];
              return <div key={slug}>
                <span aria-hidden="true">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <Link className={s.more} href={"/toepassingen/" + slug}>
                  {applications.find(item => item.slug === slug)?.menuLabel} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>;
            })}
          </div>
        </div>
      </section>
      <section id="raming" className={s.split} aria-labelledby="estimate-title">
        <div>
          <span className={s.label}>Raming voor dit spanplafondbedrijf</span>
          <h2 id="estimate-title">Waar zit de meeste tijdwinst?</h2>
          <p>Alleen al voor het voorbereiden van offertes ramen we de tijdwinst op 400 uur per jaar. De vijf posten samen komen op {total} uur. In de film ronden we dat af op 770 uur per jaar.</p>
        </div>
        <div className={s.chart}>
          <strong>Geraamde tijdwinst per jaar</strong>
          <dl>
            {estimates.map(([task, hours]) => <div key={task}>
              <dt>{task}</dt>
              <dd><span aria-hidden="true"><i style={{ width: (100 * hours / estimates[0][1]) + "%" }} /></span>{hours} uur</dd>
            </div>)}
          </dl>
          <p>De film rekent met 770 uur × € 38,58 loonkost per uur. Dat is afgerond € 29.700 aan mogelijke waarde van vrijgekomen tijd.</p>
          <p>Dit is een raming. Om de werkelijke tijdwinst te meten, vergelijken we gelijkaardige dossiers, tellen we het nazicht mee en controleren we op overlap. Wat die tijd oplevert, hangt ook af van de invoeringskosten, het gebruik en hoe het team de vrijgekomen uren besteedt.</p>
        </div>
      </section>
      <section className={s.close} data-nav-tone="dark">
        <div className={s.split}>
          <h2>Neem één offerte mee.</h2>
          <div>
            <p>Hoeveel tijd vraagt zo’n offerte bij jullie? Neem een recent voorbeeld mee. We bekijken samen wat je kunt overlaten aan Nauvi en wat je zelf wilt nakijken.</p>
            <FlowButton href="/contact?onderwerp=spanplafonds" text="Bespreek je eigen offerte" onDark />
            <a className={s.more} href="/toepassingen/offertes-voorbereiden#tijdwinst">Bereken je tijd per offerte <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </section>
    </article>
  );
}
