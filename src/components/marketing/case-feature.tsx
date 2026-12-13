import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { spanplafonds } from "./case-links";
import s from "./story.module.css";

export function CaseFeature({ placement = "home" }: { placement?: "home" | "directory" | "cases" }) {
  if (spanplafonds.status !== "published") return null;
  return (
    <section className={s.feature} aria-labelledby="case-feature">
      <Link href={spanplafonds.href} className={s.featureLink}>
        <div className={s.scene}>
          <Image src={spanplafonds.poster} alt="" width={1280} height={720} sizes="(max-width: 760px) 100vw, (max-width: 1400px) 52vw, 680px" />
          <span className={s.playIcon}><Play size={22} fill="currentColor" aria-hidden="true" /></span>
        </div>
        <div className={s.teaser}>
          <span className={s.label}>Spanplafonds · Case met raming</span>
          <h2 id="case-feature">{placement === "cases" ? spanplafonds.title
            : placement === "directory" ? "Hoe hangen aanvraag, offerte en marge samen?"
            : "Staan de zes extra spots ook op de offerte?"}</h2>
          <p>{placement === "cases"
            ? "Hoe komen zes extra spots uit de werfnota op de offerte? Volg het dossier en bekijk de raming van de tijdwinst voor één Vlaams spanplafondbedrijf."
            : "Volg één dossier bij een Vlaamse plaatser van spanplafonds. Bekijk waar dit bedrijf tijd kan winnen en hoe we dat ramen."}</p>
          <span className={s.more}>Bekijk de case · 3 min <ArrowRight size={17} aria-hidden="true" /></span>
        </div>
      </Link>
    </section>
  );
}
