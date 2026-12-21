"use client";

import { useRef, useState } from "react";
import styles from "./party-extras.module.css";

const sleeves = [
  { title: "The warm-up", tracks: [
    ["barry", "Live sax with Barry"],
    ["house-one", "House Mix 1"],
    ["calabria", "Calabria 2.0 · live sax"],
  ] },
  { title: "The dance floor", tracks: [
    ["pump-the-jam", "Pump the Jam × Sweet Dreams"],
    ["be-my-lover", "Be My Lover × My Humps"],
    ["twilight-zone", "Twilight Zone × Get This Party Rocking"],
    ["this-is-your-night", "Sunglasses At Night × This Is Your Night"],
  ] },
  { title: "The last song", tracks: [
    ["celebration", "Rhythm of the Night × Celebration"],
    ["house-three", "House Mix 3"],
    ["show-me-love", "I Want It That Way × Show Me Love"],
    ["christmas", "All I Want for Xmas Is You · live sax"],
  ] },
];

export function ListeningShelf() {
  const audio = useRef<HTMLAudioElement>(null);
  const [choices, setChoices] = useState(sleeves.map(sleeve => sleeve.tracks[0][0]));
  const [active, setActive] = useState("");
  const [playing, setPlaying] = useState(false);
  const [positions, setPositions] = useState<Record<string, number>>({});

  function savePosition(id: string, seconds: number) {
    setPositions(previous => ({ ...previous, [id]: seconds }));
  }
  const [failed, setFailed] = useState("");

  function toggle(id: string) {
    const player = audio.current!;
    if (active === id && !player.paused) {
      player.pause();
      return;
    }
    if (active !== id || player.error) {
      player.src = `/sites/tyler/audio/${id}.mp3`;
      player.currentTime = positions[id] || 0;
      setActive(id);
    }
    if (player.ended || player.currentTime >= 10) player.currentTime = 0;
    setFailed("");
    void player.play().catch((error: Error) => {
      if (error.name !== "AbortError") setFailed(id);
    });
  }

  function choose(index: number, id: string) {
    if (choices[index] === active) {
      audio.current?.pause();
      setActive("");
    }
    setChoices(choices.map((choice, i) => i === index ? id : choice));
  }

  return (
    <section id="mixes" className={styles.section} aria-labelledby="mix-title">
      <div className="site-container">
        <span className={styles.kicker}>THE LISTENING CORNER</span>
        <h2 id="mix-title">A little taste of the good vibes.</h2>
        <p className={styles.intro}>Pick a track and take it for a ten-second spin.</p>
        <audio ref={audio} preload="none"
          onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onEnded={() => { setPlaying(false); savePosition(active, 0); }}
          onTimeUpdate={event => {
            if (active && !event.currentTarget.ended) savePosition(active, Math.min(10, event.currentTarget.currentTime));
          }} />
        <div className={styles.mixes}>
          {sleeves.map(({ title, tracks }, index) => {
            const id = choices[index];
            const name = tracks.find(track => track[0] === id)![1];
            const seconds = positions[id] || 0;
            const isPlaying = active === id && playing;
            return (
              <article className={styles.mix} key={title} data-playing={isPlaying}>
                <div className={styles.vinyl} aria-hidden="true"><span>GV<br />0{index + 1}</span></div>
                <div className={styles.sleeve}>
                  <span className={styles.kicker}>SIDE 0{index + 1} / DJ GOOD VIBES</span>
                  <h3>{title}</h3>
                  <fieldset className={styles.trackList}>
                    <legend>Choose a track</legend>
                    {tracks.map(([value, label], trackIndex) => (
                      <label key={value}>
                        <input type="radio" name={`sleeve-${index}`} checked={value === id} onChange={() => choose(index, value)} />
                        <span aria-hidden="true" className={styles.trackNumber}>0{trackIndex + 1}</span>
                        <span>{label}</span>
                        <span aria-hidden="true" className={styles.check}>{value === id ? "✓" : ""}</span>
                      </label>
                    ))}
                  </fieldset>
                  <div className={styles.transport}>
                    <button type="button" onClick={() => toggle(id)} aria-label={`${isPlaying ? "Pause" : "Play"} ${name}`}>
                      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
                        <path d={isPlaying ? "M6 4h4v16H6zm8 0h4v16h-4z" : "M7 4v16l13-8z"} />
                      </svg>
                    </button>
                    <div className={styles.timeline}>
                      <div><strong>10-second preview</strong><span>0:{String(Math.floor(seconds)).padStart(2, "0")} / 0:10</span></div>
                      <input type="range" min="0" max="10" step="0.1" value={seconds}
                        aria-label={`Seek through ${name}`} aria-valuetext={`${seconds.toFixed(1)} of 10 seconds`}
                        onChange={event => {
                          const time = Number(event.target.value);
                          if (active === id && audio.current) audio.current.currentTime = time;
                          savePosition(id, time);
                        }} />
                    </div>
                  </div>
                  {failed === id && <p role="status">Playback failed. Press play to try again.</p>}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
