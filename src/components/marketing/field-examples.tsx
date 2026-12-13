"use client";

import { CalendarClock, FileText, Mail, TriangleAlert, Warehouse } from "lucide-react";
import { useId, useState } from "react";
import demo from "./application-examples.module.css";
import { ScenarioSwitch } from "./scenario-switch";
import s from "./field-examples.module.css";

function Sources({ first, second }: { first: string; second: string }) {
  return (
    <div className={`${demo.sourceLinks} ${s.sources}`}>
      <a href="#bron-1"><FileText size={14} aria-hidden="true" />{first}</a>
      <a href="#bron-2"><FileText size={14} aria-hidden="true" />{second}</a>
    </div>
  );
}

function Shipment() {
  const box = useId();
  return (
    <figure className={s.shipment}>
      <svg viewBox="0 0 282 172" fill="none" aria-hidden="true">
        <defs>
          <g id={box} stroke="currentColor" strokeLinejoin="round">
            <path d="M-24 0 0-12 24 0 0 12Z" fill="white" />
            <path d="M-24 0 0 12V38L-24 26Z" fill="var(--linen)" />
            <path d="M24 0 0 12V38L24 26Z" fill="var(--bone)" />
            <path d="M-12-6 12 6V13" />
          </g>
        </defs>
        {Array.from({ length: 24 }, (_, i) => {
          const row = Math.floor(i / 6);
          const column = i % 6;
          const damaged = i >= 22;
          return (
            <g key={i} transform={`translate(${113 + (column - row) * 28} ${17 + (column + row) * 14})`} className={damaged ? s.damage : undefined}>
              <use href={`#${box}`} />
              {damaged && <path d="M-18 12 -6 30M-18 24 -6 18" stroke="currentColor" strokeWidth="3" />}
            </g>
          );
        })}
      </svg>
      <figcaption>
        <strong>24 besteld · 24 op de bon</strong>
        <span><b>22</b> zonder gemelde schade</span>
        <span className={s.damage}><b>2</b> beschadigd</span>
        <Sources first="Leverbon LB-118" second="Bestelling PO-41" />
      </figcaption>
    </figure>
  );
}

export function DeliveryExample() {
  const [supplier, setSupplier] = useState(false);
  return (
    <>
      <Shipment />
      <ScenarioSwitch label="Voor wie is het bericht?" options={["Magazijn", "Leverancier"]} active={supplier} onChange={setSupplier} />
      <div className={s.message} aria-live="polite" aria-atomic="true">
        {supplier ? (
          <>
            <h5><Mail size={17} aria-hidden="true" />Conceptmail aan de leverancier</h5>
            <p>Dag, bij de levering op Parklaan waren twee van de 24 dozen gevelprofielen beschadigd. Het gaat om leverbon <span>LB-118</span> bij bestelling <span>PO-41</span>. Kunnen jullie die twee dozen omruilen? Zo ja, wanneer?</p>
          </>
        ) : (
          <>
            <h5><Warehouse size={17} aria-hidden="true" />Taak voor het magazijn</h5>
            <p>Zet de twee beschadigde dozen van levering <span>LB-118</span> op Parklaan apart. Kijk na of ook de profielen beschadigd zijn. Bezorg de werfleider vóór de boeking een foto van de schade.</p>
          </>
        )}
      </div>
    </>
  );
}

function RoutePlan({ detour }: { detour: boolean }) {
  return (
    <svg className={s.plan} viewBox="0 0 480 234" fill="none" aria-hidden="true">
      <g stroke="var(--border-strong)" strokeWidth="4">
        <path d="M126 119V74H354V119 M354 151V192H126V151" fill="white" />
        <path d="M126 119H354 M126 151H190V192 M290 192V151H354 M231 74V119" />
        <path d="M159 119v-27a27 27 0 0 1 27 27M310 119v-27a27 27 0 0 0-27 27" strokeWidth="1.5" />
      </g>
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 135H430" data-active={!detour} />
        <path d="M90 135V65H390V135" data-active={detour} strokeDasharray="9 10" />
        {detour && <path d="M50 135H90M390 135H430" data-active="true" />}
        <g fill="white" stroke="var(--accent)" strokeWidth="5">
          <circle cx="50" cy="135" r="9" />
          <circle cx="430" cy="135" r="9" />
        </g>
      </g>
    </svg>
  );
}

export function ChangeExample() {
  const [detour, setDetour] = useState(true);
  return (
    <>
      <ScenarioSwitch label="Vergelijk de tracés" options={["Plan P3", "Alternatief"]} active={detour} onChange={setDetour} />
      <figure className={s.route}>
        <RoutePlan detour={detour} />
        <figcaption aria-live="polite" aria-atomic="true">
          <h5>{detour ? "Langs de achterzijde · raming" : "Via het gelijkvloers · goedgekeurd"}</h5>
          <strong>{detour ? "ca. 52 m" : "38 m"}</strong>
          <p>{detour
            ? "Volgens de installateur komt er ongeveer 14 meter bij de 38 meter uit de offerte. Het nieuwe tracé en de prijs liggen nog open."
            : "De goedgekeurde offerte volgt plan P3. De projectleider gebruikt die 38 meter als basis om het meerwerk te beoordelen."}</p>
        </figcaption>
      </figure>
      <Sources first="Goedgekeurde offerte" second="Werfnotitie van 26 november" />
    </>
  );
}

export function PlanningExample() {
  const [proposal, setProposal] = useState(true);
  return (
    <>
      <ScenarioSwitch label="Vergelijk de planning" options={["Huidig", "Voorstel"]} active={proposal} onChange={setProposal} />
      <div className={s.agenda}>
        <div>
          <h5>Maandag 30 november</h5>
          <dl>
            <div className={proposal ? s.free : s.placement}>
              <dt>08.00</dt>
              <dd>{proposal ? "Andere taak te kiezen" : "Gevelprofielen plaatsen"}</dd>
            </div>
            <div>
              <dt>13.00</dt>
              <dd>Levering van de profielen</dd>
            </div>
          </dl>
        </div>
        <div>
          <h5>Dinsdag 1 december</h5>
          <dl>
            <div className={proposal ? s.placement : s.free}>
              <dt>08.00</dt>
              <dd>{proposal ? "Gevelprofielen plaatsen" : "Voorlopig vrij"}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className={s.decision} aria-live="polite" aria-atomic="true">
        {proposal ? (
          <>
            <h5><CalendarClock size={17} aria-hidden="true" />Dinsdag om 8 uur starten</h5>
            <p>Laat de werfleider maandag de levering nakijken. Als alle profielen er zijn en dinsdag nog vrij is, kan de planner ploeg B verwittigen.</p>
          </>
        ) : (
          <>
            <h5><TriangleAlert size={17} aria-hidden="true" />Vijf uur te vroeg</h5>
            <p>De ploeg staat maandag om 8 uur op de planning. De profielen komen pas om 13 uur aan. Dinsdagochtend is voorlopig nog vrij.</p>
          </>
        )}
      </div>
      <Sources first="Ploegplanning" second="Leverbevestiging" />
    </>
  );
}
