import { useId } from "react";
import { progress, reveal } from "./service-drawing";

// The mask follows the centre of the printed route across both metal folds.
const route = "M88 353 C133 342 159 327 178 284 C193 251 207 242 228 242 C269 241 282 297 313 298 C344 300 352 265 362 238 C375 205 396 196 429 183";
const assets = "/marketing/services/objects/strategy";

export function MapArt({ t }: { t: number }) {
  const maskId = useId();
  const departure = reveal(t, .06, .48);
  const travel = Math.min(1, Math.max(0, (t - .36) / 3.64));
  const distance = travel * travel * (3 - 2 * travel);
  const arrival = reveal(t, 3.74, 4.55);

  return (
    <svg viewBox="0 0 512 512" aria-hidden="true">
      <defs>
        <mask id={maskId} x="0" y="0" width="512" height="512" maskUnits="userSpaceOnUse">
          <ellipse cx="88" cy="353" rx={21 * departure} ry={28 * departure}
            fill="white" transform="rotate(22 88 353)" />
          {distance > 0 && (
            <path d={route} fill="none" stroke="white" strokeWidth="30" strokeLinecap="round"
              pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - distance} />
          )}
          <ellipse cx="429" cy="183" rx={21 * arrival} ry={28 * arrival}
            fill="white" transform="rotate(22 429 183)" />
        </mask>
      </defs>
      <image href={assets + "-base.webp"} width="512" height="512" />
      <g data-art-ink="" opacity={1 - progress(t, 5.65, 6)}
        mask={arrival < 1 ? `url(#${maskId})` : undefined}>
        <image href={assets + "-detail.webp"} width="512" height="512" />
      </g>
    </svg>
  );
}
