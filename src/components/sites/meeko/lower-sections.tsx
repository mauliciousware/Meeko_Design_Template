/* eslint-disable @next/next/no-img-element -- Preserve the source's locally archived image assets and exact crops. */
import { Interview } from "./interview";
import { ListeningShelf } from "./listening-shelf";
import { PartyExtras } from "./party-extras";

import { BrandLogo } from "./brand-logo";
import styles from "./lower-sections.module.css";

const source = "https://www.theknot.com/marketplace/dj-good-vibes-binghamton-ny-2098269";
const availability = process.env.OUTLOOK_CALENDAR_URL ||
  "https://outlook.live.com/owa/calendar/00000000-0000-0000-0000-000000000000/55a36834-5a72-46d5-9afc-05e4eee3a4c0/cid-D5491833809BFBEC/index.html";
const assets = "/sites/meeko/";
const team = [
  {
    name: "James Fuentes", role: "Musician", photo: "james.webp",
    bio: "Hearing Lisa Simpson play “Baker Street” inspired James to pick up the saxophone at age ten. Eighteen years of playing and twenty saxophones later, the bass sax is still his favorite. Around Binghamton, you can hear him play ska with Sum Doubt and acid jazz with The Shuffle.",
  },
  {
    name: "Cassandra Kline", role: "Photographer", photo: "cassandra.webp",
    bio: "Cassandra got her first film camera in high school and studied film photography in college. A cosplay shoot for her sister’s friends helped turn her digital photography hobby into professional work. What she loves about taking pictures is the chance to slow down and choose what to capture.",
  },
  {
    name: "Travis Ketzak", role: "Filmmaker", photo: "travis.webp",
    bio: "Travis Ketzak is an Upstate New York-based filmmaker specializing in shooting and editing wedding films, social media reels, and video marketing packages. He also writes, directs, shoots, edits, and produces feature and short narrative and documentary films.",
  },
];

function AvailabilityBadge({ footer = false }: { footer?: boolean }) {
  return (
    <a className={`${styles.availability} ${footer ? styles.footerAvailability : ""}`} href={availability} target="_blank" rel="noopener noreferrer" aria-label="Check event availability in Outlook (opens in a new tab)">
      <img className={styles.circularText} src="/sites/tyler/availability-text.svg" width="100" height="100" alt="" />
      <img className={styles.envelope} src={`${assets}envelope.svg`} width="28" height="19" alt="" />
    </a>
  );
}

export function LowerSections() {
  return (
    <>
      <section id="about" className={styles.about} aria-labelledby="about-heading">
        <div className={`site-container ${styles.aboutInner}`}>
          <div className={styles.aboutColumns}>
            <div className={styles.portrait}>
              <img className={styles.portraitPhoto} src="/sites/tyler/about-tyler.webp" width="1120" height="1120" alt="Tyler in a white jacket and blue bow tie, holding a microphone" loading="lazy" />
              <img className={styles.portraitOutline} src={`${assets}about-decoration.svg`} width="600" height="600" alt="" />
              <AvailabilityBadge />
            </div>
            <div className={styles.aboutContent}>
              <div className={styles.aboutText}>
                <h2 id="about-heading" className={styles.heading}>Hey! That’s me.</h2>
                <p>I’m Tyler, also known as Ty and DJ Good Vibes, based in Binghamton, New York. Music has always been a big part of my life, from disco and funk at family parties to discovering house music behind the decks.</p>
                <p>That love of music became a way to share positive energy. Whether it’s a wedding or a birthday, I’m here to make it personal, get people together, and give everyone a reason to smile and dance.</p>
              </div>
            </div>
          </div>
          <Interview />
        </div>
      </section>
      <ListeningShelf />
      <section id="team" className={styles.team} aria-labelledby="team-heading">
        <div className={`site-container ${styles.teamInner}`} id="moments">
          <h2 id="team-heading" className={styles.heading}>Meet the team</h2>
          <div className={styles.teamCards}>
            {team.map(member => (
              <article key={member.name} className={styles.profile}>
                <img src={`/sites/tyler/${member.photo}`} alt={member.name} loading="lazy" decoding="async" />
                <div className={styles.profileCopy}>
                  <span>{member.role}</span>
                  <h3>{member.name}</h3>
                  <p>{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <PartyExtras availability={availability} />
      <footer id="contact" className={styles.footer}>
        <div className={`site-container ${styles.footerInner}`}>
          <AvailabilityBadge footer />
          <div className={styles.footerGrid}>
            <div className={styles.identity}>
              <BrandLogo large />
              <p>DJ Good Vibes brings music, lighting, and live sax to celebrations in and around Binghamton.</p>
              <a className="site-button" href="#your-vibe">Plan your event</a>
            </div>
            <nav aria-label="Services">
              <h3>Services</h3>
              <a href="#weddings">Wedding DJ</a>
              <a href="#parties">Private parties</a>
              <a href="#school">School dances</a>
              <a href="#community">Community events</a>
              <a href="#fundraisers">Fundraisers</a>
              <a href="#process">MC, sound &amp; lighting</a>
              <a href="#team">Live Sax</a>
              <a href="#team">Photography</a>
              <a href="#team">Videography</a>
              <a href="#mixes">Custom mixes</a>
            </nav>
            <nav aria-label="Reviews and trust">
              <h3>Reviews &amp; trust</h3>
              <a href="#reviews">Client reviews</a>
              <a href="https://maps.google.com/?cid=2830253966827909521">Google reviews ↗</a>
              <a href={source}>The Knot ↗</a>
              <a href="https://www.bbb.org/us/ny/chenango-forks/profile/djs/dj-good-vibes-0041-236031467">Better Business Bureau ↗</a>
            </nav>
            <nav aria-label="Social and directories">
              <h3>Social &amp; directories</h3>
              <a href="https://www.instagram.com/dj_goodvibesny/">Instagram</a>
              <a href="https://www.facebook.com/p/DJ-Good-Vibes-61581679859264/">Facebook</a>
              <a href="https://linktr.ee/djgoodvibesny">Linktree</a>
              <a href="https://www.gigsalad.com/dj_good_vibes_binghamton">GigSalad</a>
            </nav>
            <div>
              <h3>Contact us</h3>
              <a href="tel:+16077593232">(607) 759-3232</a>
              <a href="mailto:djgoodvibesny@outlook.com">djgoodvibesny@outlook.com</a>
              <p>Binghamton, NY</p>
              <p>Serving venues within about two hours of Binghamton. Ask about travel farther afield.</p>
            </div>
          </div>
          <div className={styles.copyright}>
            <p>© DJ Good Vibes</p>
            <nav aria-label="Footer navigation"><a href="#about">About Tyler</a><a href="#team">Meet the team</a><a href="#hero-title">Back to top ↑</a></nav>
          </div>
        </div>
      </footer>
    </>
  );
}
