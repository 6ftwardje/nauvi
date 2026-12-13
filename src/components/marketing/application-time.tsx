"use client";

import { LockKeyhole, RotateCcw } from "lucide-react";
import { useState } from "react";
import { duration, type TimeExample } from "./application-guide";
import s from "./application-time.module.css";

const workWeeks = 46;
const valid = (value: string) => /^\d{1,4}$/.test(value.trim());

export function ApplicationTime({ example }: { example: TimeExample }) {
  const { singular, plural, weekly, now, withNauvi, scope } = example;
  const defaults = {
    weekly: { value: String(weekly), max: Math.ceil(weekly / 2) * 10 },
    now: { value: String(now), max: Math.ceil(now / 5) * 15 },
  };
  const [values, setValues] = useState(defaults);
  const fields = [
    { id: "weekly", label: `${plural.charAt(0).toUpperCase()}${plural.slice(1)} per week`, unit: "keer" },
    { id: "now", label: `Nu per ${singular}`, unit: "min" },
  ] as const;
  const complete = valid(values.weekly.value) && valid(values.now.value);
  const count = Number(values.weekly.value);
  const before = Number(values.now.value) * count;
  const after = withNauvi * count;
  const longest = Math.max(before, after, 1);
  const difference = Math.abs(before - after);
  const extra = after > before;

  return (
    <section className={s.time} id="tijdwinst" aria-labelledby="time-title">
      <header>
        <h2 id="time-title">Hoeveel tijd wint jouw team?</h2>
        <p>Verschuif de regelaars of vul je eigen cijfers in. Je start met een fictief voorbeeld.</p>
      </header>
      <div className={s.layout}>
        <div className={s.fields}>
          {fields.map(({ id, label, unit }) => {
            const { value, max } = values[id];
            const invalid = !valid(value);
            const position = invalid ? 0 : Number(value);
            const name = unit === "min" ? `${label} in minuten` : label;
            return (
              <div className={s.field} key={id}>
                <label htmlFor={`time-${id}`}>{label}</label>
                <span className={s.measurement}>
                  <input
                    id={`time-${id}`}
                    aria-label={name}
                    inputMode="numeric"
                    autoComplete="off"
                    value={value}
                    onChange={event => {
                      const next = event.target.value;
                      // Allow larger typed values without rescaling the slider during a drag.
                      const limit = valid(next) ? Math.max(defaults[id].max, Number(next)) : max;
                      setValues({ ...values, [id]: { value: next, max: limit } });
                    }}
                    aria-invalid={invalid || undefined}
                    aria-describedby={invalid ? "time-error" : undefined}
                  />
                  <span aria-hidden="true">{unit}</span>
                </span>
                <input
                  className={s.slider}
                  type="range"
                  aria-label={name}
                  aria-valuetext={`${position} ${unit}`}
                  min={0}
                  max={max}
                  step={1}
                  value={position}
                  onChange={event => setValues({ ...values, [id]: { value: event.target.value, max } })}
                  style={{ backgroundSize: `${position / max * 100}% 6px, 100% 6px` }}
                />
              </div>
            );
          })}
          <div className={s.fixed}>
            <span>Met Nauvi per {singular}</span>
            <strong><LockKeyhole size={15} aria-hidden="true" />{withNauvi} min</strong>
            <small>Vaste schatting, inclusief nazicht</small>
          </div>
          <button type="button" onClick={() => setValues(defaults)}>
            <RotateCcw size={15} aria-hidden="true" />Herstel het voorbeeld
          </button>
        </div>
        <div className={s.outcome} role="status" aria-atomic="true">
          {complete ? <>
            <span>{extra ? "Extra tijd per week" : "Geschatte tijdwinst per week"}</span>
            <strong>{duration(difference)}</strong>
            <span>{duration(difference * workWeeks)} {extra ? "extra" : "bespaard"} in {workWeeks} werkweken</span>
            <dl className={s.bars}>
              {[{ label: "Nu", total: before }, { label: "Met Nauvi", total: after }].map(({ label, total }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{duration(total)}</dd>
                  <dd className={s.track} aria-hidden="true"><span style={{ width: `${total / longest * 100}%` }} /></dd>
                </div>
              ))}
            </dl>
          </> : <p id="time-error">Vul in elk veld een geheel getal van 0 tot 9999 in.</p>}
        </div>
      </div>
      <p className={s.scope}>{scope}</p>
    </section>
  );
}
