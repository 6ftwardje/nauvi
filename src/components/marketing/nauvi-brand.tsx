const fit = { height: "auto", objectFit: "contain" } as const;

export function NauviWordmark({ className, tone }: { className?: string; tone?: "dark" }) {
  return <img className={className} src={tone === "dark" ? "/brand/nauvi-white.svg" : "/brand/nauvi.svg"} width={112} height={39} style={fit} alt="Nauvi" draggable={false} />;
}

export function NauviMark({ size, tone }: { size: number; tone?: "dark" }) {
  return <img src={tone === "dark" ? "/brand/star-reverse.svg" : "/brand/star.svg"} width={size} height={Math.round(size * 186 / 292)} style={fit} alt="" draggable={false} />;
}
