"use client";

import { CheckCircle2, FileText, Mail } from "lucide-react";
import { useState } from "react";
import { ScenarioSwitch } from "./scenario-switch";
import shared from "./application-examples.module.css";
import s from "./cost-examples.module.css";

const euros = new Intl.NumberFormat("nl-BE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const price = new Intl.NumberFormat("nl-BE", { style: "currency", currency: "EUR" });
const percent = new Intl.NumberFormat("nl-BE", { style: "percent", maximumFractionDigits: 1 });

function difference(amount: number) {
  return (amount > 0 ? "+" : "") + euros.format(amount);
}

function SourceLink({ index, title }: { index: 1 | 2; title: string }) {
  return (
    <span className={shared.sourceLinks}>
      <a href={`#bron-${index}`}><FileText size={14} aria-hidden="true" />{title}</a>
    </span>
  );
}

const quantity = 80;
const rateA = 1050;
const rateB = 1010;
const deliveryA = 7500;
const totalA = quantity * rateA + deliveryA;

function comparison(totalB: number | undefined, invalid: boolean) {
  if (invalid) return "Vul een bedrag in van 0 tot 99999,99 met maximaal twee decimalen.";
  if (totalB === undefined) {
    const threshold = euros.format((totalA - quantity * rateB) / 100);
    return `Bij ${threshold} transport kosten beide offertes evenveel. Vul de transportprijs van B in om het verschil te zien.`;
  }
  if (totalA === totalB) return "Beide offertes kosten evenveel. Vraag B wanneer de profielen op de werf kunnen zijn.";
  return `Met transport kost offerte ${totalA < totalB ? "A" : "B"} ${price.format(Math.abs(totalA - totalB) / 100)} minder. De leverdatum van B blijft open.`;
}

export function SupplierExample() {
  const [transport, setTransport] = useState("");
  const input = transport.trim();
  const valid = /^\d{1,5}([.,]\d{0,2})?$/.test(input);
  const invalid = input !== "" && !valid;
  const freightCents = valid ? Math.round(Number(input.replace(",", ".")) * 100) : undefined;
  const totalB = freightCents === undefined ? undefined : quantity * rateB + freightCents;

  return (
    <>
      <table className={s.ledger} role="table" aria-label="Prijsvergelijking voor 80 meter gevelprofiel">
        <thead role="rowgroup">
          <tr role="row">
            <th scope="col" role="columnheader">Voorwaarden</th>
            <th scope="col" role="columnheader"><SourceLink index={1} title="Offerte A" /></th>
            <th scope="col" role="columnheader"><SourceLink index={2} title="Offerte B" /></th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          <tr role="row">
            <th scope="row" role="rowheader">Beschikbaar</th>
            <td role="cell">Binnen 5 werkdagen<small>Op de werf</small></td>
            <td role="cell">Na 12 werkdagen<small>Bij afhaling</small></td>
          </tr>
          <tr role="row">
            <th scope="row" role="rowheader">Gevelprofielen</th>
            {[rateA, rateB].map(rate => (
              <td role="cell" key={rate}>{price.format(quantity * rate / 100)}<small>{quantity} m × {price.format(rate / 100)}</small></td>
            ))}
          </tr>
          <tr role="row">
            <th scope="row" role="rowheader">Transport naar de werf</th>
            <td role="cell">{price.format(deliveryA / 100)}</td>
            <td role="cell">
              <span className={s.transport}>
                <span aria-hidden="true">€</span>
                <input
                  aria-label="Transport voor offerte B in euro"
                  aria-describedby="price-result"
                  aria-invalid={invalid || undefined}
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder="Vul in"
                  value={transport}
                  onChange={event => setTransport(event.target.value)}
                />
              </span>
            </td>
          </tr>
        </tbody>
        <tfoot role="rowgroup">
          <tr role="row">
            <th scope="row" role="rowheader">Totaal geleverd</th>
            <td role="cell">{price.format(totalA / 100)}</td>
            <td role="cell">{totalB === undefined ? "Nog open" : price.format(totalB / 100)}</td>
          </tr>
        </tfoot>
      </table>
      <div className={s.verdict} role="status" id="price-result">{comparison(totalB, invalid)}</div>
    </>
  );
}

export function InvoiceExample() {
  const [paid, setPaid] = useState(false);
  const hours = 12;
  const rate = 55;
  const materials = 240;
  const subtotal = price.format(hours * rate + materials);

  return (
    <div className={s.invoices}>
      <section>
        <h5 className={shared.documentSectionTitle}>Nieuwe conceptfactuur</h5>
        <dl className={s.lines}>
          <div><dt>Werkuren<small>{hours} u × {price.format(rate)}</small></dt><dd>{price.format(hours * rate)}</dd></div>
          <div><dt>Materiaal</dt><dd>{price.format(materials)}</dd></div>
          <div><dt>Subtotaal<small>Excl. btw</small></dt><dd>{subtotal}</dd></div>
        </dl>
        <SourceLink index={1} title="Goedgekeurde prestaties" />
      </section>
      <section>
        <h5 className={shared.documentSectionTitle}>Eerdere factuur F-094</h5>
        <p className={s.invoiceInfo}>€ 420,00 · Vervaldag 19 november</p>
        <ScenarioSwitch label="Betaling bij nazicht" options={["Nog open", "Betaald"]} active={paid} onChange={setPaid} />
        <div className={s.message} role="status">
          {paid ? <>
            <strong><CheckCircle2 size={17} aria-hidden="true" />Herinnering vervalt</strong>
            <p>Koppel de betaling aan <span>F-094</span>. Het bedrag van de nieuwe conceptfactuur blijft {subtotal} excl. btw.</p>
          </> : <>
            <strong><Mail size={17} aria-hidden="true" />Concept voor de klant</strong>
            <p>Dag, volgens ons overzicht staat er nog € 420,00 open op factuur <span>F-094</span> voor de werken aan de Parklaan. Kan je ons laten weten wanneer we de betaling mogen verwachten?</p>
          </>}
        </div>
        <SourceLink index={2} title="Openstaande posten" />
      </section>
    </div>
  );
}

const contractValue = 24000;

export function MarginExample() {
  const [includeExtra, setIncludeExtra] = useState(false);
  const costs = [
    { title: "Werkuren", budget: 8500, amount: 8780 },
    { title: "Materiaal", budget: 6400, amount: 6640 + (includeExtra ? 780 : 0) },
    { title: "Onderaanneming", budget: 3700, amount: 3700 },
  ];
  const planned = costs.reduce((sum, item) => sum + item.budget, 0);
  const total = costs.reduce((sum, item) => sum + item.amount, 0);
  const targetMargin = contractValue - planned;
  const margin = contractValue - total;

  return (
    <>
      <ScenarioSwitch label="Welke kosten tel je mee?" options={["Geboekt", "Met € 780 erbij"]} active={includeExtra} onChange={setIncludeExtra} />
      <figure className={s.chart}>
        <figcaption className={shared.documentSectionTitle}>Marge op de aanneemsom</figcaption>
        <div className={s.barTitle}><span>Begroot</span><strong>{euros.format(targetMargin)} · {percent.format(targetMargin / contractValue)}</strong></div>
        <div className={s.track} aria-hidden="true" />
        <div className={s.barTitle} role="status">
          <span>{includeExtra ? "Prognose" : "Geboekt"}</span>
          <strong>{euros.format(margin)} · {percent.format(margin / contractValue)}</strong>
        </div>
        <div className={s.track} aria-hidden="true"><div style={{ width: `${100 * margin / targetMargin}%` }} /></div>
        <p>Van de {euros.format(contractValue)} blijft na {euros.format(total)} aan kosten nog {euros.format(margin)} over. Dat is {euros.format(total - planned)} minder dan begroot.</p>
      </figure>
      <table className={`${s.ledger} ${s.costs}`} role="table" aria-label="Kosten per post">
        <thead role="rowgroup">
          <tr role="row">
            <th scope="col" role="columnheader">Kostenpost</th>
            <th scope="col" role="columnheader">Budget</th>
            <th scope="col" role="columnheader">{includeExtra ? "Prognose" : "Geboekt"}</th>
            <th scope="col" role="columnheader">Verschil</th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          {costs.map(({ title, budget, amount }) => (
            <tr role="row" key={title}>
              <th scope="row" role="rowheader">{title}</th>
              <td role="cell">{euros.format(budget)}</td>
              <td role="cell">{euros.format(amount)}</td>
              <td role="cell">{difference(amount - budget)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot role="rowgroup">
          <tr role="row">
            <th scope="row" role="rowheader">Totaal</th>
            <td role="cell">{euros.format(planned)}</td>
            <td role="cell">{euros.format(total)}</td>
            <td role="cell">{difference(total - planned)}</td>
          </tr>
        </tfoot>
      </table>
      <div className={s.references}>
        <SourceLink index={1} title="Budget" />
        <SourceLink index={2} title="Kostenoverzicht" />
      </div>
    </>
  );
}
