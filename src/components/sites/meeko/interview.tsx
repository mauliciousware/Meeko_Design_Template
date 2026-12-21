"use client";

import { useEffect, useRef, useState } from "react";
import s from "./interview.module.css";

const interviewUrl = process.env.NEXT_PUBLIC_INTERVIEW_VIDEO_URL || "/Promo Videos/InterviewReadyToPost.mp4";
const poster = "/sites/tyler/interview.jpg";

const storyCards = [
  {
    title: "It started as a hobby.",
    paragraphs: [
      "When I was 20, I saved up for my first turntable. From then on, I branched out to karaoke & EDM festivals.",
      "Allowing my inner music nerd to free flow is my true happy place.",
    ],
  },
  {
    title: "I love the requests.",
    paragraphs: [
      "Tell me which song gets your sister to do her dance routine. That’s the kind of detail I want before I play at your party.",
    ],
  },
  {
    title: "I watch the room.",
    paragraphs: [
      "My favorite moment is when you see people react to a song & share the excitement with the entire crowd.",
    ],
  },
];

export function Interview() {
  const dialog = useRef<HTMLDialogElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const [showCards, setShowCards] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let enteredFullscreen = false;
    function fullscreenChanged() {
      if (document.fullscreenElement === screen.current) enteredFullscreen = true;
      else if (enteredFullscreen) {
        enteredFullscreen = false;
        dialog.current?.close();
      }
    }
    document.addEventListener("fullscreenchange", fullscreenChanged);
    return () => document.removeEventListener("fullscreenchange", fullscreenChanged);
  }, []);

  function watch() {
    const player = dialog.current;
    if (!player) return;
    player.showModal();
    setOpen(true);
    // The viewport-sized dialog also works on browsers without element fullscreen.
    void screen.current?.requestFullscreen?.().catch(() => {});
  }

  return (
    <section className={s.feature} aria-label="Why Tyler DJs">
      <div className={s.navigation}>
        <button type="button" className={s.switcher} aria-controls="interview-panels"
          onClick={() => setShowCards(value => !value)}>
          {showCards ? "← Back to the interview" : "Read Tyler’s take →"}
        </button>
      </div>
      <div id="interview-panels" className={s.window}>
        <div className={s.track} data-cards={showCards}>
          <div className={s.videoPanel} inert={showCards} aria-hidden={showCards}>
            <div className={s.copy}>
              <h2 id="interview-title">Why I DJ.</h2>
              <p>What keeps Tyler coming back to the decks? Pull up a chair and hear it from him.</p>
            </div>
            <button type="button" className={s.preview} onClick={watch} aria-haspopup="dialog" aria-label="Watch Tyler’s interview in fullscreen, 10 minutes 48 seconds">
              <video src="/sites/tyler/interview-preview.mp4" poster={poster} muted autoPlay loop playsInline aria-hidden="true" />
              <span className={s.caption}><strong>Watch the interview ↗</strong><span>10:48</span></span>
            </button>
          </div>
          <div className={s.storyPanel} inert={!showCards} aria-hidden={!showCards}>
            <h2>From behind the decks.</h2>
            <ul className={s.cards}>
              {storyCards.map(({ title, paragraphs }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  {paragraphs.map(text => <p key={text}>{text}</p>)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <dialog ref={dialog} className={s.player} aria-label="Tyler’s interview"
        onClose={() => setOpen(false)}>
        <div ref={screen} className={s.screen}>
          {open && <video src={interviewUrl} poster={poster} autoPlay muted loop playsInline controls aria-label="Why I DJ, with Tyler" />}
          <button type="button" autoFocus className={s.close} onClick={() => {
            if (document.fullscreenElement === screen.current) void document.exitFullscreen();
            else dialog.current?.close();
          }}>Close ✕</button>
        </div>
      </dialog>
    </section>
  );
}
