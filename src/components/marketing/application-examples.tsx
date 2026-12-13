import { ClipboardList } from "lucide-react";
import { applicationDemos, type StructuredSlug } from "./application-demo-content";
import { DemoFrame, DemoOutput, DownloadFileCard } from "./application-demo";
import s from "./application-examples.module.css";

export function StructuredApplicationExample({ slug }: { slug: StructuredSlug }) {
  const { title, intro, sources, output, review, worksheet, bring, related } = applicationDemos[slug];
  const { Example } = output;

  return (
    <DemoFrame
      slug={slug}
      title={title}
      intro={intro}
      sources={
        <div className={s.documents}>
          {sources.map(({ icon: Icon, title, reference, text, lines }, index) => (
            <article key={title} id={`bron-${index + 1}`} tabIndex={-1} aria-labelledby={`source-title-${index}`}>
              <header>
                <span><Icon size={19} aria-hidden="true" /></span>
                <div>
                  <h4 id={`source-title-${index}`}>{title}</h4>
                  <p>{reference}</p>
                </div>
              </header>
              {lines && <dl>
                {lines.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl>}
              {text && <p>{text}</p>}
            </article>
          ))}
        </div>
      }
      output={
        <DemoOutput title={output.title} context={output.context} statusIcon={<ClipboardList size={15} aria-hidden="true" />}>
          <Example />
        </DemoOutput>
      }
      review={review}
      bring={bring}
      related={{ href: `/toepassingen/${related.slug}#voorbeeld`, label: related.label }}
      downloads={
        <section className={`${s.reportDownloads} ${s.worksheet}`} aria-labelledby="worksheet-title">
          <div>
            <h3 id="worksheet-title">Neem de werkfiche mee</h3>
            <p>Download het oorspronkelijke voorbeeld. Vink de controles af en voeg je eigen notities toe in de pdf.</p>
          </div>
          <DownloadFileCard title={worksheet} type="PDF" href={`/downloads/${slug}-voorbeeld.pdf`} />
        </section>
      }
    />
  );
}
