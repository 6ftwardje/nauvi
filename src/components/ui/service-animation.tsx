"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useSyncExternalStore } from "react";
import type { MotionValue } from "motion";
import { progress } from "./service-drawing";
import { DigitalScene, GrowthScene } from "./service-market-scenes";
import { AutomationScene, StrategyScene } from "./service-process-scenes";
import s from "./services-stack.module.css";

const scenes = {
  strategy: {
    Drawing: StrategyScene,
    description: "Een knelpunt bij de controle gaat via de businesscase naar een gefaseerde roadmap.",
  },
  automation: {
    Drawing: AutomationScene,
    description: "Een mail wordt met gegevens uit CRM en ERP een conceptofferte. Een collega keurt die goed vóór verzending.",
  },
  digital: {
    Drawing: DigitalScene,
    description: "Een zoekresultaat leidt naar de website en maakt het aanbod zichtbaar.",
  },
  growth: {
    Drawing: GrowthScene,
    description: "Een lead doorloopt de salesfases. Het rapport toont de voortgang en de prognose.",
  },
};

export type ServiceId = keyof typeof scenes;

const loopSeconds = 6;
export const holdAt = 4.95;
const resetAt = 5.65;
const reducedQuery = "(prefers-reduced-motion: reduce)";
const stillFrame = () => holdAt;

export function useServiceFrame(clock: MotionValue<number>) {
  const subscribe = useCallback((notify: () => void) => clock.on("change", notify), [clock]);
  const read = useCallback(() => clock.get(), [clock]);
  return useSyncExternalStore(subscribe, read, stillFrame);
}

function usePlayback(active: boolean, clock: MotionValue<number>) {
  const svg = useRef<SVGSVGElement>(null);
  const played = useRef(false);

  useLayoutEffect(() => {
    const element = svg.current;
    if (!element) return;
    const preference = window.matchMedia(reducedQuery);
    let visible = false;
    let elapsed = 0;
    let frame = 0;
    let previous: number | null = null;

    function tick(now: number) {
      if (previous !== null) elapsed += Math.min((now - previous) / 1000, .1);
      previous = now;
      clock.set(elapsed % loopSeconds);
      frame = requestAnimationFrame(tick);
    }

    function syncPlayback() {
      cancelAnimationFrame(frame);
      previous = null;
      if (active && visible && !document.hidden && !preference.matches) frame = requestAnimationFrame(tick);
    }

    function prepare() {
      elapsed = 0;
      if (preference.matches) clock.set(holdAt);
      else if (active || !played.current) clock.set(0);
      syncPlayback();
    }

    prepare();
    if (active) played.current = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    if (active) observer.observe(element);
    preference.addEventListener("change", prepare);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", prepare);
      document.removeEventListener("visibilitychange", syncPlayback);
      cancelAnimationFrame(frame);
    };
  }, [active, clock]);

  return svg;
}

export function ServiceAnimation({ id, title, capabilities, active, onStep, clock }: {
  id: ServiceId;
  title: string;
  capabilities: readonly string[];
  active: boolean;
  onStep: (index: number) => void;
  clock: MotionValue<number>;
}) {
  const { Drawing, description } = scenes[id];
  const svg = usePlayback(active, clock);
  const t = useServiceFrame(clock);
  const reset = progress(t, resetAt, loopSeconds);
  const step = reset > .5 || t < 1.6 ? 0 : t < 3.35 ? 1 : 2;
  useEffect(() => onStep(step), [onStep, step]);

  return (
    <>
      <svg ref={svg} viewBox="0 0 560 210" role="img" aria-label={title + ". " + description}
        fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g opacity={1 - reset}><Drawing t={Math.min(t, holdAt)} /></g>
        {reset > 0 && <g opacity={reset}><Drawing t={0} /></g>}
      </svg>
      <div className={s.storyCaption} aria-hidden="true">
        {capabilities.map((point, index) => (
          <span key={point} data-active={index === step}>{point}</span>
        ))}
      </div>
    </>
  );
}
