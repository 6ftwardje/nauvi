import {
  ChartNoAxesColumnIncreasing, ChartNoAxesGantt, Check, Database, FileText,
  ListChecks, Mail, Package, Send, UserRound, UserRoundCheck,
  type LucideIcon,
} from "lucide-react";
import { BLUE, Glyph, INK, Label, LINE, MUTED, PAPER, Signal, TINT, progress, pulse, reveal, trace } from "./service-drawing";

type Frame = { t: number };

const roadmap = [
  { label: "Pilot", start: 425, end: 454 },
  { label: "Uitrol", start: 450, end: 490 },
  { label: "Opvolging", start: 483, end: 532 },
] as const;

export function StrategyScene({ t }: Frame) {
  const selection = .65 + .35 * reveal(t, 0, .35);
  const inspection = reveal(t, 0, .22) * (1 - progress(t, .35, .76));
  const estimate = reveal(t, 1.59, 2.48);
  const approved = reveal(t, 2.32, 2.66);
  const ring = 2 * Math.PI * 29;

  return (
    <g>
      <Signal d="M188 122H207" to={[207, 122]} travel={progress(t, .80, 1.56)} />
      <Signal d="M285 122H316" to={[316, 122]} travel={progress(t, 2.79, 3.41)} />

      <rect x="8" y="24" width="174" height="158" rx="9" fill={PAPER} stroke={INK} strokeWidth="1.6" />
      <Glyph icon={ListChecks} x={29} y={45} size={20} />
      <Label x={48} y={50}>Procesanalyse</Label>
      <path d="M9 65H181" stroke={LINE} strokeWidth="1" />
      <rect x="18" y="109" width="154" height="26" rx="5" fill={TINT} opacity={selection} />
      <path d="M31 95V113M31 131V149" stroke={LINE} strokeWidth="1.4" strokeLinecap="round" />
      {["Intake", "Controle", "Opvolging"].map((label, index) => {
        const y = 86 + index * 36;
        return (
          <g key={label}>
            <circle cx="31" cy={y} r="4.5" fill={PAPER} stroke={MUTED} strokeWidth="1.6" />
            <Label x={48} y={y + 5} small>{label}</Label>
          </g>
        );
      })}
      <circle cx="31" cy="122" r="4.5" fill={BLUE} stroke={BLUE} strokeWidth="1.6" opacity={selection} />
      <circle cx="31" cy="122" r={6 + 7 * reveal(t, 0, .76)}
        fill="none" stroke={BLUE} strokeWidth="1.2" opacity={inspection * .55} />

      <Label x={246} y={71} anchor="middle">Businesscase</Label>
      <circle cx="246" cy="122" r="29" fill={PAPER} stroke={LINE} strokeOpacity=".36" strokeWidth="5" />
      <circle cx="246" cy="122" r="29" fill="none" stroke={BLUE} strokeWidth="5" strokeLinecap="round"
        transform="rotate(-90 246 122)" strokeDasharray={`${ring * .76 * estimate} ${ring}`} opacity={estimate > 0 ? 1 : 0} />
      <g opacity={1 - approved}>
        <Glyph icon={ChartNoAxesColumnIncreasing} x={246} y={122} />
      </g>
      <g opacity={approved} transform={`translate(246 122) scale(${.82 + .18 * approved}) translate(-246 -122)`}>
        <Glyph icon={Check} x={246} y={122} color={BLUE} />
      </g>

      <rect x="322" y="24" width="230" height="158" rx="9" fill={PAPER} stroke={INK} strokeWidth="1.6" />
      <Glyph icon={ChartNoAxesGantt} x={343} y={45} size={20} />
      <Label x={362} y={50}>Roadmap</Label>
      <path d="M323 65H551" stroke={LINE} strokeWidth="1" />
      {roadmap.map(({ label, start, end }, index) => {
        const y = 86 + index * 36;
        const filled = reveal(t, 3.43 + index * .22, 3.99 + index * .22);
        const bar = `M${start} ${y}H${end}`;
        return (
          <g key={label}>
            <Label x={337} y={y + 5} small>{label}</Label>
            <path d={`M423 ${y}H535`} stroke={LINE} strokeWidth="1" opacity=".32" />
            <path d={bar} stroke={LINE} strokeWidth="7" opacity=".28" />
            <path d={bar} fill="none" stroke={index === 0 ? BLUE : MUTED} strokeWidth="7" strokeLinecap="round" {...trace(filled)} />
          </g>
        );
      })}
    </g>
  );
}

function WorkflowNode({ x, icon, label, emphasis, approved = 0, lift = 0 }: {
  x: number;
  icon: LucideIcon;
  label: string;
  emphasis: number;
  approved?: number;
  lift?: number;
}) {
  return (
    <g>
      <g transform={`translate(0 ${-lift})`}>
        <rect x={x - 24} y="94" width="48" height="48" rx="11" fill={PAPER} stroke={INK} strokeWidth="1.6" />
        <rect x={x - 24} y="94" width="48" height="48" rx="11" fill={TINT} stroke={BLUE} strokeWidth="1.6" opacity={emphasis} />
        <g opacity={1 - approved}>
          <Glyph icon={icon} x={x} y={118} />
        </g>
        {approved > 0 && (
          <g opacity={approved}>
            <Glyph icon={UserRoundCheck} x={x} y={118} color={BLUE} />
          </g>
        )}
      </g>
      <Label x={x} y={168} anchor="middle">{label}</Label>
    </g>
  );
}

export function AutomationScene({ t }: Frame) {
  const signed = reveal(t, 3.62, 3.95);
  const received = reveal(t, 0, .22) * (1 - progress(t, .36, .72));

  return (
    <g>
      <Signal d="M82 118H175" to={[175, 118]} travel={progress(t, .28, 1.02)} />
      <Signal d="M235 118H329" to={[329, 118]} travel={progress(t, 2.74, 3.46)} />
      <Signal d="M389 118H479" to={[479, 118]} travel={progress(t, 4.12, 4.80)} />

      <Signal d="M157 61V67Q157 75 165 75H188Q196 75 196 83V88" to={[196, 88]} down travel={progress(t, 1.64, 2.21)} />
      <Signal d="M253 61V67Q253 75 245 75H222Q214 75 214 83V88" to={[214, 88]} down travel={progress(t, 1.82, 2.39)} />
      {[{ x: 157, icon: Database, label: "CRM" }, { x: 253, icon: Package, label: "ERP" }].map(({ x, icon, label }, index) => (
        <g key={label}>
          <rect x={x - 35} y="23" width="70" height="32" rx="7" fill={PAPER} stroke={LINE} strokeWidth="1.4" />
          <rect x={x - 35} y="23" width="70" height="32" rx="7" fill={TINT} stroke={BLUE} strokeWidth="1.4"
            opacity={pulse(t, 1.33 + index * .18, 2.16 + index * .18)} />
          <Glyph icon={icon} x={x - 18} y={39} size={16} color={MUTED} />
          <Label x={x - 4} y={44} small>{label}</Label>
        </g>
      ))}

      <WorkflowNode x={52} icon={Mail} label="Mailbox" emphasis={1 - progress(t, .49, .95)} lift={2 * received} />
      <WorkflowNode x={205} icon={FileText} label="Conceptofferte"
        emphasis={pulse(t, .81, 1.61) + pulse(t, 2.16, 2.95)} />
      <WorkflowNode x={359} icon={UserRound} label="Goedkeuring" emphasis={reveal(t, 3.34, 3.66)} approved={signed} />
      <WorkflowNode x={509} icon={Send} label="Verzonden" emphasis={reveal(t, 4.65, 4.95)} />
    </g>
  );
}
