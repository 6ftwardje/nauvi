"use client";

import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { chapters, clock, spanplafonds } from "./case-links";
import s from "./story.module.css";

type Chapter = typeof chapters[number];

export function CaseFilm() {
  const player = useRef<HTMLVideoElement>(null);
  const [chapter, setChapter] = useState<Chapter>(chapters[0]);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    function prepare() {
      const match = chapters.find(item => "#" + item.id === location.hash);
      if (!match) return;
      setChapter(match);
      // A client-side navigation may otherwise retain the scroll position of the task page.
      player.current?.scrollIntoView({ block: "center", behavior: "instant" });
      if (player.current?.hasAttribute("src")) {
        player.current.pause();
        player.current.currentTime = match.start;
      }
    }
    prepare();
    window.addEventListener("hashchange", prepare);
    return () => window.removeEventListener("hashchange", prepare);
  }, []);

  function play(item: Chapter, fromList = false) {
    const video = player.current;
    if (!video) return;
    if (fromList) {
      history.replaceState(history.state, "", "#" + item.id);
      video.scrollIntoView({ block: "nearest" });
    }
    setChapter(item);
    setStarted(true);
    setFailed(false);
    // Keep the 66 MB film off the network until the visitor presses play.
    if (!video.hasAttribute("src") || video.error) video.src = spanplafonds.movie;
    if (video.readyState === 0) {
      // Some mobile players defer seeking until they know the duration.
      video.onloadedmetadata = () => {
        video.currentTime = item.start;
        video.onloadedmetadata = null;
      };
    } else {
      video.currentTime = item.start;
    }
    void video.play().catch(error => {
      if (error.name !== "AbortError") setFailed(true);
    });
    if (!fromList) video.focus({ preventScroll: true });
  }

  return <>
    <figure className={s.film}>
      <div className={s.player}>
        {chapters.map(({ id }) => <span key={id} id={id} aria-hidden="true" className={s.fragment} />)}
        <video ref={player} playsInline controls={started} preload="none" poster={spanplafonds.poster}
          tabIndex={started ? 0 : -1} aria-label="Van aanvraag tot marge"
          onTimeUpdate={event => {
            const time = event.currentTarget.currentTime;
            setChapter(chapters.findLast(item => time >= item.start) ?? chapters[0]);
          }}
          onError={() => setFailed(true)}>
          <track kind="captions" label="Nederlands" srcLang="nl" src={spanplafonds.subtitles} default />
        </video>
        {(!started || failed) && (
          <button type="button" className={s.play} onClick={() => play(chapter)}
            aria-label={chapter.start ? "Speel de video af vanaf " + clock(chapter.start) + " · " + chapter.label : "Speel de video af · 3 min"}>
            <span className={s.playIcon}><Play size={24} fill="currentColor" aria-hidden="true" /></span>
            <span>{chapter.start ? chapter.label + " · " + clock(chapter.start) : spanplafonds.title}</span>
            <span>03:00</span>
          </button>
        )}
      </div>
      <figcaption>
        {failed && <span role="alert">Afspelen lukt niet. <a href={spanplafonds.movie}>Open de film rechtstreeks</a> of lees de tekst hieronder. </span>}
        <noscript><a href={spanplafonds.movie}>Bekijk de video · 3 min</a> · </noscript>
        Case met raming voor één Vlaams spanplafondbedrijf. De werf en schermen zijn fictief.
      </figcaption>
    </figure>
    <div className={s.chapters} role="group" aria-label="Kies een fragment">
      <p>Kies een fragment</p>
      {chapters.map(item => (
        <button type="button" key={item.id} aria-current={item.id === chapter.id ? "true" : undefined}
          onClick={() => play(item, true)}>
          <span><Play size={10} fill="currentColor" aria-hidden="true" /> {clock(item.start)}</span>
          {item.label}
        </button>
      ))}
    </div>
  </>;
}
