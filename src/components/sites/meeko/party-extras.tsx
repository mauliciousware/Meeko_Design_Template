"use client";
import { type FormEvent, useRef, useState } from "react";
import styles from "./party-extras.module.css";
const counties = [
  "Broome", "Cayuga", "Chemung", "Chenango", "Cortland",
  "Delaware", "Oneida", "Onondaga", "Tioga", "Tompkins",
];

const questions = [
  {
    title: "What are we celebrating?",
    options: [
      "Wedding",
      "Birthday or milestone",
      "School dance",
      "Community event",
      "Fundraiser",
      "Something else",
    ],
  },
  {
    title: "What’s your kind of energy?",
    options: [
      "Relaxed & soulful",
      "Everybody on the dance floor",
      "A little of everything",
      "Help me find my vibe",
    ],
  },
  {
    title: "How big is your crew?",
    options: ["Under 50", "50–100", "100–200", "200+", "Still figuring it out"],
  },
];
export function PartyExtras({ availability }: { availability: string }) {
  const [step, setStep] = useState(0),
    [answers, setAnswers] = useState<string[]>(["", "", ""]),
    [date, setDate] = useState(""),
    [place, setPlace] = useState(""),
    [duration, setDuration] = useState(""),
    [notes, setNotes] = useState(""),
    [status, setStatus] = useState("");
  const title = useRef<HTMLHeadingElement>(null);
  const move = (n: number) => {
    setStep(n);
    setStatus("");
    requestAnimationFrame(() => title.current?.focus());
  };
  const summary = `My celebration\nEvent: ${answers[0]}\nVibe: ${answers[1]}\nGuests: ${answers[2]}\nDate: ${date || "To be decided"}\nVenue / town: ${place || "To be decided"}\nHours: ${duration || "To be decided"}\nMusic & details: ${notes || "Let’s talk it through"}`;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [method, setMethod] = useState("");
  const [reachTime, setReachTime] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || sent) return;
    const website = new FormData(event.currentTarget).get("website");
    setSending(true);
    setStatus("");
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          method,
          reachTime: reachTime.trim(),
          summary,
          website,
        }),
      });
      if (response.status === 400) {
        setStatus("Please check your contact details and the best time to reach you.");
        return;
      }
      if (!response.ok || !(await response.json()).sent) throw new Error();
      setSent(true);
      title.current?.focus();
    } catch {
      setStatus(
        "We couldn’t confirm your request. Try again or email Tyler directly.",
      );
    } finally {
      setSending(false);
    }
  }
  return (
    <>
      <section id="service-area" className={`${styles.section} ${styles.area}`}>
        <div className={`site-container ${styles.areaGrid}`}>
          <div>
            <span className={styles.kicker}>GOOD VIBES, ON THE ROAD</span>
            <h2>
              Based in Binghamton.
              <br />
              Made for your dance floor.
            </h2>
            <p className={styles.intro}>
              I usually travel up to two hours from Binghamton, NY.
            </p>
            <h3 className={styles.countyHeading}>Counties I regularly serve</h3>
            <ul className={styles.counties}>
              {counties.map((county) => <li key={county}>{county}</li>)}
            </ul>
            <p>
              Planning a party farther away? I’m happy to travel beyond the
              local area for an additional fee.
            </p>
            <a className="site-button" href="#your-vibe">
              Tell me where the party is ↗
            </a>
          </div>
          <figure className={styles.map}>
            <svg
              viewBox="0 0 480 420"
              role="img"
              aria-label="Illustrative 100-mile circle centered on Binghamton; actual travel depends on route"
            >
              <path
                d="M0 135Q100 70 210 150T480 100M90 0Q180 160 70 420M390 0Q290 160 410 420M0 310Q180 210 480 320"
                stroke="#a5bdc8"
                strokeWidth="2"
                fill="none"
              />
              <g fill="none" stroke="#6f9aad">
                {[150, 137, 124, 111].map((r) => (
                  <circle key={r} cx="240" cy="210" r={r} />
                ))}
              </g>
              <circle cx="240" cy="210" r="150" fill="#b9dfff" opacity=".4" />
              <g className={styles.mapNotes} fill="#456b7b" fontSize="28">
                <text x="160" y="160">
                  ♪
                </text>
                <text x="310" y="220">
                  ♫
                </text>
                <text x="190" y="300">
                  ♪
                </text>
              </g>
              <circle
                cx="240"
                cy="210"
                r="13"
                fill="#ffe397"
                stroke="#1d1d1d"
              />
              <circle cx="240" cy="210" r="4" fill="#1d1d1d" />
              <text
                x="240"
                y="248"
                textAnchor="middle"
                fontSize="18"
                fontWeight="600"
              >
                Binghamton, NY
              </text>
              <text x="240" y="390" textAnchor="middle" fontSize="12">
                100-MILE RADIUS / ILLUSTRATIVE
              </text>
            </svg>
            <figcaption>
              Travel time varies by route. Circle is a guide, not a driving-time
              boundary.
            </figcaption>
          </figure>
        </div>
      </section>
      <section id="your-vibe" className={styles.section}>
        <div className="site-container">
          <span className={styles.kicker}>LET’S FIND YOUR FREQUENCY</span>
          <h2>
            Your people. Your party.
            <br />
            What’s your vibe?
          </h2>
          <p className={styles.intro}>
            A few little details to get a great conversation started.
          </p>
          <a className={`site-button ${styles.checkDate}`} href={availability} target="_blank" rel="noopener noreferrer" aria-label="Check availability in Outlook (opens in a new tab)">
            Check availability
          </a>
          <div className={styles.wizard}>
            <div
              className={styles.progress}
              aria-label={`Step ${step + 1} of 5`}
            >
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} data-active={i <= step} />
              ))}
              <b>{step + 1}/5</b>
            </div>
            <h3 ref={title} tabIndex={-1}>
              {step < 3
                ? questions[step].title
                : step === 3
                  ? "Let’s picture the night."
                  : "Sounds like the start of something good."}
            </h3>
            {step < 3 ? (
              <div
                className={styles.options}
                role="group"
                aria-label={questions[step].title}
              >
                {questions[step].options.map((option) => (
                  <button
                    key={option}
                    aria-pressed={answers[step] === option}
                    onClick={() =>
                      setAnswers((old) =>
                        old.map((v, i) => (i === step ? option : v)),
                      )
                    }
                  >
                    {option}
                    <span aria-hidden="true">
                      {answers[step] === option ? "●" : "○"}
                    </span>
                  </button>
                ))}
              </div>
            ) : step === 3 ? (
              <div className={styles.fields}>
                <label>
                  When’s the celebration?{" "}
                  <small>Leave blank if you’re still planning.</small>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </label>
                <label>
                  Venue or town
                  <input
                    value={place}
                    onChange={(e) => setPlace(e.target.value)}
                    placeholder="A venue, a town, or still exploring"
                    maxLength={200}
                  />
                </label>
                <label>
                  How many hours of music?
                  <input
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="e.g. 4 hours, or not sure yet"
                    maxLength={100}
                  />
                </label>
                <label>
                  Must-plays, please-don’t-plays, and anything else
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    maxLength={3000}
                    rows={3}
                  />
                </label>
              </div>
            ) : (
              <>
                <pre className={styles.summary}>{summary}</pre>
                {sent ? (
                  <p role="status">
                    Thanks, {name.trim()}! Your request was sent. Tyler will follow up by {method.toLowerCase()}.
                  </p>
                ) : (
                  <form className={styles.fields} onSubmit={submit}>
                    <label>
                      Your name
                      <input
                        required
                        autoComplete="name"
                        maxLength={100}
                        value={name}
                        disabled={sending}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </label>
                    <label>
                      Email address
                      <input
                        required
                        type="email"
                        autoComplete="email"
                        maxLength={254}
                        value={email}
                        disabled={sending}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </label>
                    <label>
                      Phone number
                      <input required type="tel" autoComplete="tel" maxLength={30}
                        pattern="[+]?(?:[ \(\).\-]*[0-9]){7,15}[ \(\).\-]*"
                        title="Enter a phone number with 7 to 15 digits."
                        value={phone} onChange={(e) => setPhone(e.target.value)} />
                    </label>
                    <label>
                      Preferred contact method
                      <select required value={method} onChange={(e) => setMethod(e.target.value)}>
                        <option value="">Choose a contact method</option>
                        <option>Email</option>
                        <option>Phone call</option>
                        <option>Text message</option>
                      </select>
                    </label>
                    <label>
                      Best time to reach you
                      <input required maxLength={100} placeholder="Weekdays after 5 pm ET"
                        value={reachTime} onChange={(e) => setReachTime(e.target.value)} />
                    </label>
                    <input hidden name="website" autoComplete="off" />
                    <button
                      className="site-button"
                      type="submit"
                      disabled={sending}
                    >
                      {sending ? "Sending…" : "Send to Tyler →"}
                    </button>
                    <div role="status">
                      {status && (
                        <p>
                          {status}{" "}
                          <a href="mailto:djgoodvibesny@outlook.com">
                            djgoodvibesny@outlook.com
                          </a>
                        </p>
                      )}
                    </div>
                  </form>
                )}
              </>
            )}
            <div className={styles.actions}>
              {step > 0 && !sent && (
                <button
                  className="site-button"
                  disabled={sending}
                  onClick={() => move(step - 1)}
                >
                  ← Back
                </button>
              )}
              {step < 4 && (
                <button
                  className="site-button"
                  disabled={step < 3 && !answers[step]}
                  onClick={() => move(step + 1)}
                >
                  {step === 3
                    ? "See my party notes"
                    : "Keep the good vibes going"}{" "}
                  →
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
