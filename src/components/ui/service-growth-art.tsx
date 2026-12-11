import { useId } from "react";
import { progress, reveal } from "./service-drawing";

type Corner = readonly [x: number, y: number];

type MetalBar = {
  back: Corner;
  front: Corner;
  right: Corner;
  foot: readonly [back: number, front: number, right: number];
  start: number;
  end: number;
};

const bars: readonly MetalBar[] = [
  { back: [99, 327.5], front: [119, 343.5], right: [194, 324.5], foot: [417, 432.5, 422], start: .24, end: 1.36 },
  { back: [204.5, 255.5], front: [225.5, 271], right: [299.5, 251], foot: [399, 418, 407], start: .92, end: 2.18 },
  { back: [310, 161], front: [331, 176.5], right: [404, 157], foot: [388.5, 403.5, 392], start: 1.62, end: 3.13 },
];

const artDir = "/marketing/services/objects/";

// Each vertical face grows from its own projected baseline. This keeps both feet
// planted while the two faces and the brushed metal top share a continuous edge.
function faceMatrix(x: number, y: number, slope: number, height: number) {
  const rest = 1 - height;
  return `matrix(1 ${rest * slope} 0 ${height} 0 ${rest * (y - slope * x)})`;
}

function ReportBar({ bar, t, material, shadow }: { bar: MetalBar; t: number; material: string; shadow: string }) {
  const height = progress(t, bar.start, bar.end);
  if (height === 0) return null;

  const [[bx, by], [fx, fy], [rx, ry]] = [bar.back, bar.front, bar.right];
  const [baseBack, baseFront, baseRight] = bar.foot;
  const frontSlope = (baseRight - baseFront) / (rx - fx);
  const sideSlope = (baseFront - baseBack) / (fx - bx);
  const frontMatrix = faceMatrix(fx, baseFront, frontSlope, height);
  const sideMatrix = faceMatrix(fx, baseFront, sideSlope, height);

  // Map all three top corners to their current heights. The cap keeps its
  // polished surface, even where the perspective gives its edges different slopes.
  const sourceSlope = (ry - fy) / (rx - fx);
  const backDepth = by - fy - sourceSlope * (bx - fx);
  const baseDepth = baseBack - baseFront - frontSlope * (bx - fx);
  const rest = 1 - height;
  const scaleY = height + rest * baseDepth / backDepth;
  const shear = rest * (frontSlope - baseDepth / backDepth * sourceSlope);
  const translateY = height * fy + rest * baseFront - shear * fx - scaleY * fy;
  const capMatrix = `matrix(1 ${shear} 0 ${scaleY} 0 ${translateY})`;

  return (
    <g opacity={reveal(t, bar.start, bar.start + .25)}>
      <ellipse cx={fx + 12} cy={baseFront - 5} rx={40 + height * 16} ry={5.5}
        transform={`rotate(-9 ${fx} ${baseFront})`}
        fill="#4a3728" filter={shadow} opacity={.24 * height} />
      <g fill={material}>
        <polygon transform={sideMatrix}
          points={`${bx - 7},${by - 2} ${fx + 1},${fy - 1} ${fx + 1},${baseFront + 5} ${bx - 7},${baseBack + 5}`} />
        <polygon transform={frontMatrix}
          points={`${fx},${fy - 1} ${rx + 5},${ry - 2} ${rx + 5},${baseRight + 5} ${fx},${baseFront + 5}`} />
        <polygon transform={capMatrix}
          points={`${bx - 7},${by - 32} ${rx + 5},${ry - 32} ${rx + 5},${ry - 1} ${fx},${fy + 1} ${bx - 7},${by - 4}`} />
      </g>
    </g>
  );
}

export function GrowthArt({ t }: { t: number }) {
  const id = useId();
  const arrowStart = 2.65;
  const arrowEnd = 4.18;
  const position = Math.min(1, Math.max(0, (t - arrowStart) / (arrowEnd - arrowStart)));
  // Follow the shaft up to its neck. The head opens from that joint so its
  // wide wings stay connected throughout the last beat.
  const ink = .55 * position + .45 * progress(t, arrowStart, arrowEnd);
  const projection = -120 + 325 * ink;
  const headPhase = Math.min(1, Math.max(0, (t - 4.06) / .82));
  const head = .35 * headPhase + .65 * progress(t, 4.06, 4.88);
  const shadow = `url(#${id}-shadow)`;

  return (
    <svg viewBox="0 0 512 512" aria-hidden="true">
      <defs>
        <pattern id={id + "-metal"} patternUnits="userSpaceOnUse" width="512" height="512">
          <image href={artDir + "growth-bars.webp"} width="512" height="512" />
        </pattern>
        <clipPath id={id + "-page"}>
          <path d="M0 0H512V351H467C439 354 424 344 404 365C393 373 386 385 382.5 398C378 415 376 449 356 459L345 512H0Z" />
        </clipPath>
        <clipPath id={id + "-print"}>
          <rect x={projection - 600} y="-512" width="600" height="1536" transform="rotate(-39.65)" />
        </clipPath>
        <image id={id + "-arrow"} href={artDir + "growth-detail.webp"} width="512" height="512" />
        <clipPath id={id + "-shaft"}>
          <path d="M0 0H298V104H323L333.2 95.6L346.5 106L350.5 119L360.2 127H512V512H0Z" />
        </clipPath>
        <clipPath id={id + "-tip"}>
          <path d="M298 40H390V127H360.2L350.5 119L346.5 106.8L332.8 96.2L323 104H298Z" />
        </clipPath>
        <filter id={id + "-shadow"} x="-40%" y="-150%" width="180%" height="400%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <image href={artDir + "growth-base.webp"} width="512" height="512" />
      <g data-art-ink="" opacity={1 - progress(t, 5.65, 6)}>
        <g clipPath={`url(#${id}-page)`}>
          {bars.map(bar => <ReportBar key={bar.start} bar={bar} t={t} material={`url(#${id}-metal)`} shadow={shadow} />)}
        </g>
        {ink > 0 && (
          <g clipPath={`url(#${id}-print)`}>
            <use href={`#${id}-arrow`} clipPath={`url(#${id}-shaft)`} />
          </g>
        )}
        {head > 0 && (
          <g transform={`translate(339.7 101) scale(${head}) translate(-339.7 -101)`}>
            <use href={`#${id}-arrow`} clipPath={`url(#${id}-tip)`} />
          </g>
        )}
      </g>
    </svg>
  );
}
