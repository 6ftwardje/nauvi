import { useId } from "react";
import { cubicBezier } from "motion";

const assets = "/marketing/services/objects/";
const lensCentre = { x: 357, y: 237 };
const magnification = 1.48;
const easeScan = cubicBezier(.45, 0, .55, 1);

// Overscan the glass just under the photographed metal rim to avoid a hairline
// gap between the live magnified print and its housing at fractional sizes.
const glass = "M337 149C360 146 382 156 396 171C413 189 426 213 429 238C433 264 428 286 418 302C406 319 389 327 371 326C349 326 327 314 312 298C297 280 287 257 284 235C280 210 286 186 296 172C307 156 322 150 337 149Z";

export function LensArt({ t }: { t: number }) {
  const id = useId();
  const page = id + "-page";
  const aperture = id + "-glass";
  const surface = id + "-surface";
  const shadow = id + "-shadow";
  const glaze = id + "-glaze";
  const reflection = id + "-reflection";
  // Follow the printed graph along one track, with a pause to read its peak.
  const forward = easeScan(Math.min(1, Math.max(0, (t - .08) / 3.1)));
  const returnTrip = easeScan(Math.min(1, Math.max(0, (t - 5.15) / .85)));
  const scan = forward * (1 - returnTrip);
  const dx = -119 + 91 * scan;
  const dy = 22 - 49 * scan;
  // Map the same point on the fixed page to the centre of the moving glass.
  const sampleX = (1 - magnification) * lensCentre.x - magnification * dx;
  const sampleY = (1 - magnification) * lensCentre.y - magnification * dy;

  return (
    <svg viewBox="0 0 512 512" aria-hidden="true">
      <defs>
        <image id={page} href={assets + "digital-base.webp"} width="512" height="512" />
        <clipPath id={aperture}><path d={glass} /></clipPath>
        <clipPath id={surface}><path d="M56 126Q54 114 70 111L361 55Q384 50 387 77L401 382Q402 392 391 396L109 467Q91 471 89 452Z" /></clipPath>
        <radialGradient id={shadow}>
          <stop offset="60%" stopColor="#182d4d" stopOpacity=".23" />
          <stop offset="100%" stopColor="#182d4d" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={glaze} cx="46%" cy="43%" r="62%">
          <stop offset="42%" stopColor="#dcedff" stopOpacity=".02" />
          <stop offset="76%" stopColor="#94b7d4" stopOpacity=".13" />
          <stop offset="100%" stopColor="#173d61" stopOpacity=".35" />
        </radialGradient>
        <radialGradient id={reflection}>
          <stop offset="10%" stopColor="#fff" stopOpacity=".57" />
          <stop offset="74%" stopColor="#fff" stopOpacity=".2" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <use href={"#" + page} />
      <g clipPath={`url(#${surface})`}>
        <g transform={`translate(${dx} ${dy})`}>
          <ellipse cx="349" cy="254" rx="119" ry="134" transform="rotate(-22 349 254)" fill={`url(#${shadow})`} />
        </g>
      </g>
      <g transform={`translate(${dx} ${dy})`}>
        <g clipPath={`url(#${aperture})`}>
          <use href={"#" + page} transform={`matrix(${magnification} 0 0 ${magnification} ${sampleX} ${sampleY})`} />
          <path d={glass} fill={`url(#${glaze})`} />
          <ellipse cx="327" cy="174" rx="26" ry="12" transform="rotate(-37 327 174)" fill={`url(#${reflection})`} />
          <ellipse cx="385" cy="305" rx="33" ry="10" transform="rotate(-18 385 305)" fill={`url(#${reflection})`} />
        </g>
        <image href={assets + "digital-detail.webp"} width="512" height="512" />
      </g>
    </svg>
  );
}
