"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { BrandLogo } from "./brand-logo";
import styles from "./upper-sections.module.css";

const knotProfile = "https://www.theknot.com/marketplace/dj-good-vibes-binghamton-ny-2098269";
const navigation = [["Home", "/"], ["Events", "#works"], ["The Process", "#process"], ["About Tyler", "#about"], ["Team", "#team"], ["Contact", "#contact"]];
const information = [
  { title: "Your Event", text: "Your people. Your music. Your night.", icon: "record", href: "#works" },
  { title: "Meet Tyler", text: "The person behind the good vibes.", icon: "headphones", href: "#about" },
  { title: "Let’s Talk", text: "Let’s make your celebration happen.", icon: "microphone", href: "#contact" },
];
const projects = [
  {
    title: "Wedding celebrations", slug: "weddings", category: "Your day, your soundtrack",
    note: "M13 18a4.5 3.3 -20 1 1-2-2.8V2h2c0 4 8 4 6 12-1-3-3-4-6-5Z",
    text: "From the first song to the last dance, let’s make the music feel like you. Share your favorites and we’ll plan a celebration with your people at its heart.",
    photos: [
      { file: "wedding-1.webp", alt: "Guests dancing under strings of lights" },
      { file: "wedding-2.webp", alt: "A crowded wedding reception dance floor" },
      { file: "wedding-3.webp", alt: "Hands in the air at a wedding reception" },
      { file: "wedding-4.webp", alt: "A first dance dip in front of the DJ booth" },
    ],
  },
  {
    title: "Private parties", slug: "parties", category: "Birthdays & milestones",
    note: "M10 18a4 3.2 -20 1 1-2-2.8V5l13-3v13a4 3.2 -20 1 1-2-2.8V7l-9 2Z",
    text: "A birthday, a milestone, or a reason to get everyone together. Bring your favorite people and I’ll bring a set shaped around the occasion.",
    photos: [
      { file: "private-4.webp", alt: "Guests celebrating a 60th birthday" },
      { file: "private-2.webp", alt: "Backyard celebration viewed from the porch" },
      { file: "private-3.webp", alt: "Colorful lights on the party dance floor" },
      { file: "private-1.webp", alt: "Friends gathered under string lights" },
    ],
  },
  {
    title: "School dances", slug: "school", category: "Music & positive energy",
    note: "M12 18a4.3 3.2 -20 1 1-2-2.8V1h2c1 3 8 3 7 10-2-3-4-4-7-5v2c2 2 8 2 7 9-2-3-4-4-7-5Z",
    text: "A room full of friends and a soundtrack to match. Thoughtful planning, quality sound, and music chosen for your crowd make the night feel special.",
    photos: [
      { file: "school-1.webp", alt: "Students dancing in a purple-lit gym" },
      { file: "school-2.webp", alt: "Dance floor under red lights" },
      { file: "school-3.webp", alt: "DJ Good Vibes booth under blue lights" },
      { file: "school-4.webp", alt: "Tyler mixing music at a school dance" },
    ],
  },
  {
    title: "Community events", slug: "community", category: "Good music, shared moments",
    note: "M7 19a3 2.6 -20 1 1-2-2.4V5l17-3v14a3 2.6 -20 1 1-2-2.4V6l-5.5 1v10.5a3 2.6 -20 1 1-2-2.4V7.4L7 8.5Z",
    text: "Bring the community together through music. From fundraisers to local celebrations, I help set the scene with sound, lighting, and a personal touch.",
    photos: [
      { file: "community-3.webp", alt: "Tyler at his outdoor DJ booth" },
      { file: "community-2.webp", alt: "Outdoor stage beside a community gathering" },
      { file: "community-1.webp", alt: "Community fair in a gym" },
      { file: "community-4.webp", alt: "Families visiting tents at an outdoor fair" },
    ],
  },
  {
    title: "Fundraisers", slug: "fundraisers", category: "Music for your cause",
    note: "M10 19a4 3 -20 1 1-2-2.7V5l13-3v14a4 3 -20 1 1-2-2.7V10l-9 2ZM10 8v1.8l9-2V5.9Z",
    text: "From the first welcome to the final thank-you, I’ll work with your organizers to fit the music around speakers, raffles, and announcements.",
    photos: [
      { file: "fundraisers-2.webp", alt: "Fundraiser guests in a banquet hall" },
      { file: "fundraisers-1.webp", alt: "Musicians performing at a fundraiser" },
      { file: "fundraisers-4.webp", alt: "Group photo at a holiday fundraiser" },
      { file: "fundraisers-3.webp", alt: "Fundraiser tables seen from the DJ booth" },
    ],
  },
];

function Artwork({ name, width, height, className = "" }: {name: string; width: number; height: number; className?: string}) {
  return <Image src={`${["record", "headphones", "microphone"].includes(name) ? "/sites/tyler" : "/sites/meeko"}/${name}.svg`} alt="" width={width} height={height} className={className} unoptimized />;
}

export function UpperSections() {
  const [paused, setPaused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const info = useRef<HTMLDivElement>(null);
  const stack = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const mobileNav = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      header.current?.style.setProperty("--header-top", `${Math.max(20, 40 - window.scrollY)}px`);
      const desktop = window.innerWidth >= 1300;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const progress = reduced ? 1 : Math.min(1, Math.max(0, window.scrollY / 350));
      info.current?.style.setProperty("--spread", String(desktop ? progress : 1));
      const cards = stack.current?.querySelectorAll<HTMLElement>("article");
      cards?.forEach((card, index) => {
        const next = cards[index + 1];
        const overlap = next && desktop && !reduced ? Math.max(0, Math.min(1, (700 - next.getBoundingClientRect().top) / 540)) : 0;
        card.style.setProperty("--card-scale", String(1 - overlap * .05));
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); }
      if (event.key === "Tab") {
        const links = mobileNav.current?.querySelectorAll<HTMLAnchorElement>("a");
        if (!links?.length) return;
        if (event.shiftKey && document.activeElement === menuButton.current) { event.preventDefault(); links[links.length - 1].focus(); }
        else if (!event.shiftKey && document.activeElement === links[links.length - 1]) { event.preventDefault(); menuButton.current?.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return <>
    {menuOpen && <div className={styles.backdrop} onClick={() => setMenuOpen(false)} />}
    <header ref={header} className={styles.header}>
      <div className={styles.navbar}>
        <Link href="/" aria-label="DJ Good Vibes home"><BrandLogo /></Link>
        <nav aria-label="Main navigation" className={styles.desktopNav}>{navigation.map(([name, href]) => <a key={name} href={href}><span>{name}</span></a>)}</nav>
        <div className={styles.socials}>
          <a href="https://linktr.ee/djgoodvibesny" aria-label="Linktree">
            <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" stroke="#147742" strokeWidth="3.3">
              <path d="M12 1v9M4 3l16 14M20 3 4 17M1 10h22M12 16v7" />
            </svg>
          </a>
          <a href="https://www.facebook.com/p/DJ-Good-Vibes-61581679859264/" aria-label="Facebook">
            <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="12" fill="#0866ff" />
              <path fill="white" d="M10 24v-9H7v-3.5h3V9q0-5 5-5h2.5v3.5h-2q-1.5 0-1.5 1.8v2.2h3.5L17 15h-3v9Z" />
            </svg>
          </a>
        </div>
        <button ref={menuButton} type="button" className={styles.menuButton} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}><span className={menuOpen ? styles.menuClose : ""}><i /><i /></span></button>
      </div>
      {menuOpen && <nav ref={mobileNav} id="mobile-navigation" className={styles.mobileNav} aria-label="Mobile navigation">{navigation.map(([name, href]) => <a key={name} href={href} onClick={() => setMenuOpen(false)}>{name}</a>)}</nav>}
    </header>
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.heroInner}>
        <h1 id="hero-title"><span className={styles.firstLine}><span className={styles.hello}>Hello!</span><span className={styles.portrait}>{["ty1.webp", "ty2.webp", "ty4.webp"].map((photo, n) => <Image key={n} src={`/sites/tyler/${photo}`} alt="" width={105} height={105} priority />)}</span><span>I&apos;m Tyler,</span></span><span className={styles.secondLine}>your good-vibes DJ.</span></h1>
        <p>I bring <strong>good music</strong>, <strong>positive energy</strong>, and a <strong>personal touch</strong> to weddings, parties, and celebrations in Binghamton, New York.</p>
        <a href={knotProfile} className={styles.knotBadge}>
          <Image src="/sites/tyler/the-knot.png" alt="As seen on The Knot" width={120} height={105} unoptimized />
        </a>
        <div className={styles.development} aria-hidden="true"><span>Good Music</span><Artwork name="sparkle" width={33} height={40} /><Artwork name="motion-lines" width={17} height={22} /></div>
        <Artwork name="headphones" width={76} height={76} className={styles.pen} />
        <Artwork name="microphone" width={46} height={74} className={styles.drink} />
        <div className={styles.noCode} aria-hidden="true"><span>Good Vibes Only</span><Artwork name="peace-hand" width={21} height={26} /><Artwork name="accent-lines" width={26} height={24} /></div>
      </div>
    </section>
    <section className={styles.infoSection} aria-label="Explore DJ Good Vibes">
      <div className={styles.infoBackground} />
      <div ref={info} className={styles.infoCards}>
        {information.map(item => <article className={styles.infoCard} key={item.title}>
          <span className={styles.recordNotes} aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i></span>
          <Artwork name={item.icon} width={92} height={68} />
          <h3>{item.title}</h3><p>{item.text}</p>
          <a href={item.href} aria-label={item.title} className={styles.circleLink}><Artwork name="arrow" width={17} height={12} /></a>
        </article>)}
      </div>
    </section>

    <section className={styles.portfolio} id="works" aria-labelledby="works-title">
      <div className="site-container">
        <div className={styles.sectionIntro}><h2 id="works-title">Good times, your way</h2><p>A personal soundtrack for your <strong>wedding</strong>, <strong>party</strong>, or <strong>celebration</strong>. Let’s make it one to remember.</p></div>
        <div ref={stack} className={styles.projectStack}>{projects.map(project => <article id={project.slug} className={styles.project} key={project.slug}>
          <div className={styles.projectCopy}>
            <h2>{project.title}</h2>
            <p className={styles.category}>{project.category}</p>
            <p className={styles.description}>{project.text}</p>
            <a className="site-button" href="#your-vibe">
              <svg className={styles.eventNote} width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <path d={project.note} fill="currentColor" fillRule="evenodd" />
              </svg>
              Plan Your Event
            </a>
          </div>
          <div className={styles.deck} data-paused={paused}>
            <a className={styles.projectImage} href="#your-vibe" aria-label={`Plan your event · ${project.title}`}>
              {project.photos.map(photo => (
                <Image key={photo.file} src={`/sites/tyler/${photo.file}`} alt={photo.alt}
                  width={1200} height={880} sizes="(min-width:1300px) 540px, (min-width:810px) 880px, 85vw" />
              ))}
            </a>
            <button type="button" aria-label={paused ? "Resume event slideshows" : "Pause event slideshows"}
              onClick={() => setPaused(value => !value)}>{paused ? "▶" : "Ⅱ"}</button>
          </div>
        </article>)}</div>
        <div className={styles.more}><p>Have something to celebrate?</p><a className="site-button" href="#your-vibe">Let’s Talk Music</a></div>
      </div>
    </section>
  </>;
}
