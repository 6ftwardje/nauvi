import { ChartNoAxesCombined, ChevronRight, Columns3, House, Megaphone, Newspaper, Search, UserRound } from "lucide-react";
import { BLUE, Glyph, INK, Label, LINE, MUTED, PAPER, Signal, TINT, progress, pulse, reveal, trace } from "./service-drawing";

const channels = ["SEO", "GEO", "AEO"];
const publications = [
  { title: "Nieuws", icon: Newspaper },
  { title: "Ads", icon: Megaphone },
];

export function DigitalScene({ t }: { t: number }) {
  const result = reveal(t, 1.59, 2.08);
  const visit = progress(t, 2.35, 3.09);
  const load = reveal(t, 0, .68);

  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect x="16" y="24" width="202" height="37" rx="18.5" fill={PAPER} stroke={INK} strokeWidth="1.6" />
      <Glyph icon={Search} x={36} y={42.5} size={19} />
      <Label x={55} y={48}>dakwerker Gent</Label>

      <rect x="16" y="72" width="202" height="64" rx="8" fill={PAPER} stroke={LINE} strokeWidth="1.4" />
      <rect x="16" y="72" width="202" height="64" rx="8" fill={TINT} stroke={BLUE} strokeWidth="1.6" opacity={result} />
      <Label x={29} y={99} color={BLUE}>Dakwerken in Gent</Label>
      <path d="M29 115h99m8 0h18" stroke={LINE} strokeWidth="1.5" />
      <Glyph icon={ChevronRight} x={198} y={104} size={17} color={BLUE} />
      {channels.map((channel, index) => {
        const x = 16 + index * 69;
        const highlight = reveal(t, 1.66 + index * .14, 2.09 + index * .14);
        return (
          <g key={channel}>
            <rect x={x} y="150" width="64" height="31" rx="6" fill={PAPER} stroke={LINE} strokeWidth="1.3" />
            <rect x={x} y="150" width="64" height="31" rx="6" fill={TINT} stroke={BLUE} strokeWidth="1.3" opacity={highlight * .55} />
            <Label x={x + 32} y={171} anchor="middle">{channel}</Label>
          </g>
        );
      })}

      <Signal d="M224 104H274" to={[274, 104]} travel={visit} />

      <rect x="280" y="24" width="264" height="157" rx="8" fill={PAPER} stroke={INK} strokeWidth="1.6" />
      <circle cx="280" cy="104" r="3" fill={BLUE} opacity={pulse(t, 2.89, 3.39)} />
      <path d="M280.8 48.5h262.4" stroke={LINE} strokeWidth="1.2" />
      {[294, 302, 310].map(x => <circle key={x} cx={x} cy="36" r="2" fill={MUTED} />)}
      <rect x="294" y="61" width="67" height="53" rx="5" fill={TINT} />
      <g opacity={.8 + .2 * load} transform={`translate(0 ${4 * (1 - load)})`}>
        <Glyph icon={House} x={327.5} y={87.5} size={31} />
      </g>
      <Label x={374} y={83}>Dakwerken</Label>
      <path d="M374 96h137m-137 9h98" fill="none" stroke={LINE} strokeWidth="1.5" {...trace(reveal(t, .12, 1.04))} />
      {publications.map(({ title, icon }, index) => {
        const x = 294 + index * 122;
        const published = reveal(t, 3.40 + index * .28, 4 + index * .28);
        return (
          <g key={title}>
            <rect x={x} y="129" width="114" height="37" rx="5" fill="none" stroke={LINE} strokeWidth="1.2" />
            <rect x={x} y="129" width="114" height="37" rx="5" fill={TINT} stroke={BLUE} strokeWidth="1.3" opacity={published * .62} />
            <g opacity={.8 + .2 * published} transform={`translate(0 ${3 * (1 - published)})`}>
              <Glyph icon={icon} x={x + 20} y={147.5} size={19} color={BLUE} />
            </g>
            <Label x={x + 38} y={153}>{title}</Label>
          </g>
        );
      })}
    </g>
  );
}

const stages = ["Lead", "Offerte", "Akkoord"];

export function GrowthScene({ t }: { t: number }) {
  const proposal = progress(t, .06, .65);
  const approval = progress(t, .87, 1.48);
  const lift = Math.sin(Math.PI * proposal) + Math.sin(Math.PI * approval);
  const leadX = 64 + 87 * (proposal + approval);
  const report = progress(t, 1.64, 2.11);
  const actual = reveal(t, 2.09, 2.72);
  const projection = reveal(t, 2.72, 3.36);
  const adjustment = progress(t, 3.52, 4.36);
  const forecastX = 455 + 67 * projection;
  const forecastY = 103 - (16 + 13 * adjustment) * projection;

  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect x="16" y="24" width="270" height="157" rx="8" fill={PAPER} stroke={INK} strokeWidth="1.6" />
      <Glyph icon={Columns3} x={39} y={44} size={20} />
      <Label x={58} y={49}>Salesfases</Label>
      <path d="M16.8 63h268.4" stroke={LINE} strokeWidth="1.2" />
      {stages.map((stage, index) => {
        const x = 64 + index * 87;
        return (
          <g key={stage}>
            <Label x={x} y={90} anchor="middle" small>{stage}</Label>
            <rect x={x - 37} y="100" width="74" height="60" rx="6" fill={TINT} fillOpacity=".45" />
          </g>
        );
      })}
      <g transform={`translate(${leadX} ${130 - 5 * lift}) rotate(${-3 * lift})`}>
        <rect x="-29" y="-17" width="58" height="34" rx="5" fill={PAPER} stroke={BLUE} strokeWidth="1.6" />
        <Glyph icon={UserRound} x={-11} y={0} size={18} color={BLUE} />
        <path d="M4 -3h15M4 4h9" fill="none" stroke={MUTED} strokeWidth="1.4" />
      </g>
      <Signal d="M292 130H332" to={[332, 130]} travel={report} />

      <rect x="338" y="24" width="206" height="157" rx="8" fill={PAPER} stroke={INK} strokeWidth="1.6" />
      <Glyph icon={ChartNoAxesCombined} x={361} y={44} size={20} />
      <Label x={380} y={49}>Salesrapport</Label>
      <path d="M338.8 63h204.4M354 77v62h173" fill="none" stroke={LINE} strokeWidth="1.2" />
      <path d="M361 129 385 121 403 125" fill="none" stroke={INK} strokeWidth="2.1" />
      <path d="M403 125 429 110 455 103" fill="none" stroke={LINE} strokeWidth="1.4" opacity=".50" />
      <path d="M403 125 429 110 455 103" fill="none" stroke={INK} strokeWidth="2.1" {...trace(actual)} />
      <circle cx="455" cy="103" r="3" fill={INK} opacity={reveal(t, 2.50, 2.76)} />
      <path d={`M455 103L${forecastX} ${forecastY}`} stroke={BLUE} strokeWidth="1.8" strokeDasharray="4 4" opacity={projection} />
      <circle cx={forecastX} cy={forecastY} r="3.2" fill={BLUE} opacity={projection} />
      <circle cx={forecastX} cy={forecastY} r={4.5 + 4 * reveal(t, 4.23, 4.93)} fill="none" stroke={BLUE} strokeWidth="1.3" opacity={pulse(t, 4.23, 4.93)} />
      <path d="M354 159h20" stroke={BLUE} strokeWidth="1.6" strokeDasharray="4 4" />
      <Label x={382} y={164} small color={MUTED}>Prognose</Label>
    </g>
  );
}
