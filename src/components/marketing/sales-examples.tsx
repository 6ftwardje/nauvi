"use client";

import { CalendarClock, CalendarDays, CircleCheck, CircleHelp, FileText, Mail, MessageSquare, Phone, Reply } from "lucide-react";
import { useState } from "react";
import { ScenarioSwitch } from "./scenario-switch";
import shared from "./application-examples.module.css";
import s from "./sales-examples.module.css";

export function IntakeExample() {
  const [answered, setAnswered] = useState(false);
  const FieldStatus = answered ? CircleCheck : CircleHelp;

  return (
    <>
      <ScenarioSwitch
        label="Bekijk Lottes dossier"
        options={["Eerste mail", "Na antwoord"]}
        active={answered}
        onChange={setAnswered}
      />
      <div className={s.intake}>
        <div>
          <h5 className={s.heading} aria-live="polite">
            {answered ? "Adres en toegang aangevuld" : "Twee vragen voor Lotte"}
          </h5>
          {answered && (
            <blockquote className={s.reply}>
              “Lindeplein 8 in Mechelen. Via de zijpoort kunnen jullie rechtstreeks naar het terras.”
            </blockquote>
          )}
          <dl className={s.file}>
            <div className={s.updated}>
              <dt><FieldStatus size={16} aria-hidden="true" />Werfadres</dt>
              <dd>{answered ? "Lindeplein 8, Mechelen" : "Lindeplein · huisnummer en gemeente opvragen"}</dd>
            </div>
            <div className={s.updated}>
              <dt><FieldStatus size={16} aria-hidden="true" />Toegang</dt>
              <dd>{answered ? "Via de zijpoort naar het terras" : "Leverroute navragen"}</dd>
            </div>
            <div><dt>Oppervlakte</dt><dd>Circa 72 m² · nog op te meten</dd></div>
            <div><dt>Voorkeur</dt><dd>April · planning nog open</dd></div>
            <div><dt>Bijlage</dt><dd>Eén foto van het terras</dd></div>
          </dl>
        </div>
        <div className={s.draft}>
          <h5 className={s.heading}><Mail size={18} aria-hidden="true" />Conceptmail aan Lotte</h5>
          <p>Dag Lotte,</p>
          {answered ? (
            <>
              <p>Bedankt voor de info over de zijpoort. Wanneer past het voor jullie dat we het terras opmeten?</p>
              <p>Dan bekijken we ter plaatse ook de doorgang voor het materiaal en bespreken we of april haalbaar is.</p>
            </>
          ) : (
            <>
              <p>Bedankt voor de foto van het terras. Kun je ons het huisnummer en de gemeente nog bezorgen?</p>
              <p>Langs waar kunnen we het materiaal tot op het terras brengen? Dan spreken we samen een moment af voor de opmeting.</p>
            </>
          )}
        </div>
      </div>
      <div className={shared.sourceLinks}>
        <a href="#bron-1"><Mail size={14} aria-hidden="true" />Aanvraag van Lotte</a>
        <a href="#bron-2"><FileText size={14} aria-hidden="true" />Dossierafspraken</a>
      </div>
    </>
  );
}

export function FollowUpExample() {
  const [replied, setReplied] = useState(false);
  const LatestIcon = replied ? Reply : CalendarClock;

  return (
    <>
      <ScenarioSwitch
        label="Heeft Bram intussen gereageerd?"
        options={["Nog niet", "Ja, zonet"]}
        active={replied}
        onChange={setReplied}
      />
      <ol className={s.timeline} role="list" aria-label="Contact met Bram">
        <li>
          <Mail size={18} aria-hidden="true" />
          <div><strong>19 november</strong>Versie 2 voor de vloer en plinten verstuurd.</div>
        </li>
        <li>
          <Phone size={18} aria-hidden="true" />
          <div><strong>Afspraak met Bram</strong>Hij overlegt intern. Na een week vragen we of de startperiode past.</div>
        </li>
        <li>
          <LatestIcon size={18} aria-hidden="true" />
          <div>
            <strong>26 november</strong>
            {replied ? "“Kunnen jullie een week later starten? Dan is de keuken klaar.”" : "Nog geen antwoord. Vandaag is de afgesproken opvolgdag."}
          </div>
        </li>
      </ol>
      <div className={s.action}>
        <h5 className={s.heading} aria-live="polite">
          {replied ? <><CalendarDays size={18} aria-hidden="true" />Nieuwe taak voor de planner</> : <><Mail size={18} aria-hidden="true" />Conceptmail aan Bram</>}
        </h5>
        {replied ? (
          <p>De opvolgmail vervalt. Kijk na of de ploeg een week later kan starten. Geef de mogelijke data door aan de dossierbeheerder, die Bram terugbelt.</p>
        ) : (
          <p>Dag Bram, hebben jullie de offerte voor de vloer en plinten kunnen bespreken? Past de voorgestelde startperiode voor jullie? Dan kijk ik met onze planner welke dag de ploeg kan starten.</p>
        )}
      </div>
      <div className={shared.sourceLinks}>
        <a href="#bron-1"><FileText size={14} aria-hidden="true" />Offerte O-214</a>
        <a href="#bron-2"><MessageSquare size={14} aria-hidden="true" />Gespreksnotitie</a>
      </div>
    </>
  );
}
