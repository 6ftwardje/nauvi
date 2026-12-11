"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motionValue, type MotionValue } from "motion";
import { holdAt, ServiceAnimation, useServiceFrame, type ServiceId } from "./service-animation";
import { GrowthArt } from "./service-growth-art";
import { LensArt } from "./service-lens-art";
import { MapArt } from "./service-map-art";
import s from "./services-stack.module.css";

export type StackService = {
  id: ServiceId;
  title: string;
  text: string;
  capabilities: readonly string[];
};

function ServiceGradient({ service }: { service: string }) {
  return <div className={s.gradient} data-service={service} aria-hidden="true"><div className={s.colorField} /></div>;
}

const artScenes = { strategy: MapArt, digital: LensArt, growth: GrowthArt };
const desktopArtQuery = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
const readDesktopArt = () => window.matchMedia(desktopArtQuery).matches;
const serverDesktopArt = () => false;

function subscribeDesktopArt(notify: () => void) {
  const query = window.matchMedia(desktopArtQuery);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

function TimedArt({ id, clock }: { id: keyof typeof artScenes; clock: MotionValue<number> }) {
  const t = useServiceFrame(clock);
  const Art = artScenes[id];
  return <Art t={t} />;
}

function ServiceIdentity({ service, eyebrow, step, clock, showArt, mirrored = false }: {
  service: StackService;
  eyebrow: string;
  step: number;
  clock: MotionValue<number>;
  showArt: boolean;
  mirrored?: boolean;
}) {
  const Heading = mirrored ? "div" : "h3";

  return (
    <div className={s.identity}>
      <div aria-hidden="true" className={s.object} data-object={service.id} data-step={step}>
        {showArt && (service.id === "automation" ? <>
          <img src="/marketing/services/objects/automation-base.webp" alt="" width="512" height="512" loading="lazy" decoding="async" />
          <img className={s.objectDetail} src="/marketing/services/objects/automation-detail.webp" alt="" width="512" height="512" loading="lazy" decoding="async" />
        </> : <TimedArt id={service.id} clock={clock} />)}
      </div>
      <div className={s.identityText}>
        <span className={s.eyebrow} aria-hidden="true">{eyebrow}</span>
        <Heading className={s.panelTitle}>{service.title}</Heading>
      </div>
    </div>
  );
}

function ServiceCard({ service, active, step, onStep, clock }: {
  service: StackService;
  active: boolean;
  clock: MotionValue<number>;
  step: number;
  onStep: (id: ServiceId, step: number) => void;
}) {
  const listLabel = "service-list-" + service.id;
  const updateStep = useCallback((next: number) => onStep(service.id, next), [onStep, service.id]);

  return (
    <div className={s.card}>
      <div className={s.drawing}>
        <ServiceAnimation
          id={service.id}
          title={service.title}
          capabilities={service.capabilities}
          active={active}
          clock={clock}
          onStep={updateStep}
        />
      </div>
      <div className={s.copy}>
        <p className={s.description}>{service.text}</p>
        <p className={s.listTitle} id={listLabel}>Wat dit omvat</p>
        <ul className={s.capabilities} aria-labelledby={listLabel}>
          {service.capabilities.map((point, index) => (
            <li key={point} data-active={index === step}>{point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ServicesStack({ services, eyebrow = "Onze services" }: {
  services: readonly StackService[];
  eyebrow?: string;
}) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const desktopArt = useSyncExternalStore(subscribeDesktopArt, readDesktopArt, serverDesktopArt);
  const [clocks] = useState(() => ({
    strategy: motionValue(holdAt),
    automation: motionValue(holdAt),
    digital: motionValue(holdAt),
    growth: motionValue(holdAt),
  }));
  const [steps, setSteps] = useState<Partial<Record<ServiceId, number>>>({});
  const onStep = useCallback((id: ServiceId, step: number) => {
    setSteps(previous => previous[id] === step ? previous : { ...previous, [id]: step });
  }, []);

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const panels = Array.from(section.querySelectorAll<HTMLElement>("[data-panel]"));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function update() {
      frame = 0;
      const height = window.innerHeight;
      const bounds = section!.getBoundingClientRect();
      const visible = bounds.bottom > 0 && bounds.top < height;
      section!.toggleAttribute("data-in-view", visible);
      if (!visible) return;
      const tops = panels.map(panel => panel.getBoundingClientRect().top);
      let current = 0;
      panels.forEach((panel, index) => {
        if (tops[index] <= height / 2) current = index;
        if (motion.matches) return;
        const next = tops[index + 1] ?? height;
        const covered = Math.min(1, Math.max(0, 1 - next / height));
        panel.style.setProperty("--entry-shade", String(Math.min(1, Math.max(0, tops[index] / (height * .2)))));
        panel.style.setProperty("--card-opacity", String(Math.max(0, 1 - covered * 1.4)));
        panel.style.setProperty("--card-transform", "scale(" + (1 - covered * .06) + ") translateY(" + (-covered * 40) + "px)");
      });
      setActive(current);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function fit() {
      section!.dataset.sticky = String(!motion.matches);
      // When a panel exceeds the viewport, let its bottom edge reach the screen before it sticks.
      for (const panel of panels) panel.style.setProperty("--sticky-top", Math.min(0, window.innerHeight - panel.offsetHeight) + "px");
      schedule();
    }

    const sizes = new ResizeObserver(fit);
    panels.forEach(panel => sizes.observe(panel));
    fit();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", fit);
    motion.addEventListener("change", fit);
    return () => {
      sizes.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", fit);
      motion.removeEventListener("change", fit);
      cancelAnimationFrame(frame);
    };
  }, [services.length]);

  return (
    <section id="services" ref={root} tabIndex={-1} aria-labelledby="services-heading" data-nav-tone="dark" className={s.stack}>
      <h2 className={s.srOnly} id="services-heading">{eyebrow}</h2>
      {services.map((service, index) => (
        <article className={s.panel} key={service.id} data-panel={service.id}>
          <ServiceGradient service={service.id} />
          <div className={s.contents}>
            <ServiceIdentity service={service} eyebrow={eyebrow} step={steps[service.id] ?? 2} clock={clocks[service.id]} showArt={!desktopArt} />
            <ServiceCard service={service} active={active === index} step={steps[service.id] ?? 2} clock={clocks[service.id]} onStep={onStep} />
          </div>
        </article>
      ))}
      <div className={s.background} aria-hidden="true">
        <div className={s.backdrop}>
          {services[active] && <ServiceGradient service={services[active].id} />}
          <div className={s.desktopTitle}>
            <div className={s.titleSlot}>
              {services.map((service, index) => (
                <div key={service.id} className={s.titleLayer} data-active={active === index}>
                  <ServiceIdentity service={service} eyebrow={eyebrow} step={steps[service.id] ?? 2} clock={clocks[service.id]} showArt={desktopArt} mirrored />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
