import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cubicBezier } from "motion";

export const INK = "#203954";
export const BLUE = "#2064b9";
export const MUTED = "#536a80";
export const LINE = "#849bb2";
export const PAPER = "#f7fafd";
export const TINT = "#e0ecf9";

export function Glyph({ icon: Icon, x, y, size = 23, color = INK }: {
  icon: LucideIcon;
  x: number;
  y: number;
  size?: number;
  color?: string;
}) {
  return <Icon x={x - size / 2} y={y - size / 2} size={size} color={color}
    style={{ strokeWidth: 1.75 * 24 / size }} aria-hidden="true" />;
}

export function Label({ x, y, children, anchor = "start", small = false, color = INK }: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  small?: boolean;
  color?: string;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fill={color} stroke="none"
      fontFamily="Inter, system-ui, sans-serif"
      fontSize={small ? "var(--scene-detail, 13px)" : "var(--scene-label, 15px)"}
      fontWeight={small ? 400 : 500}>
      {children}
    </text>
  );
}

const handoff = cubicBezier(.77, 0, .175, 1);
// The same quick launch and long landing used by the panel's colour field.
const settle = cubicBezier(.22, 1, .36, 1);

function fraction(time: number, start: number, end: number) {
  return Math.min(1, Math.max(0, (time - start) / (end - start)));
}

export function progress(time: number, start: number, end: number) {
  return handoff(fraction(time, start, end));
}

export function reveal(time: number, start: number, end: number) {
  return settle(fraction(time, start, end));
}

export function trace(amount: number) {
  return {
    pathLength: 1,
    strokeDasharray: "1 1",
    strokeDashoffset: 1 - amount,
    opacity: amount > 0 ? 1 : 0,
  };
}

export function pulse(time: number, start: number, end: number) {
  const peak = (start + end) / 2;
  return progress(time, start, peak) * (1 - progress(time, peak, end));
}

// The travelling dash follows the same path as its guide, including around corners.
export function Signal({ d, to, down = false, travel }: {
  d: string;
  to: [number, number];
  down?: boolean;
  travel: number;
}) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={LINE} strokeWidth="1.4" />
      {travel > 0 && travel < 1 && (
        <path d={d} stroke={BLUE} strokeWidth="2.6" pathLength="1"
          strokeDasharray=".16 1.2" strokeDashoffset={.16 - 1.16 * travel}
          opacity={Math.min(1, travel * 12, (1 - travel) * 12)} />
      )}
      <g transform={`translate(${to[0]} ${to[1]}) rotate(${down ? 90 : 0})`}>
        <path d="m-5-4.5 5 4.5-5 4.5" stroke={LINE} strokeWidth="1.4" />
        <path d="m-5-4.5 5 4.5-5 4.5" stroke={BLUE} strokeWidth="1.8"
          opacity={reveal(travel, .75, 1)} />
      </g>
    </g>
  );
}
