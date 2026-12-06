"use client";

import { useState } from "react";

const initialLinks = [
  { slug: "field-notes", target: "read.cv/mira/field-notes", clicks: "2.4k", tint: "peach", icon: "↗", time: "12 min ago" },
  { slug: "slow-mornings", target: "open.spotify.com/playlist/slow-mornings", clicks: "891", tint: "mint", icon: "♫", time: "Yesterday" },
  { slug: "studio-visit", target: "are.na/mira/studio-visit", clicks: "327", tint: "lavender", icon: "⌘", time: "Tue, 10:42 am" },
];

function Icon({ name, size = 18, stroke = 1.7 }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: stroke, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  const paths = {
    link: <><path d="M10 13.5a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.2 1.2"/><path d="M14 10.5a5 5 0 0 0-7.1 0l-2 2A5 5 0 0 0 12 19.6l1.2-1.2"/></>,
    arrow: <><path d="M7 17 17 7"/><path d="M7 7h10v10"/></>,
    copy: <><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/></>,
    chart: <><path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 6-7"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

function HalftoneArt() {
  return (
    <div className="art-card" aria-label="Cobalt halftone cloud over a pixelated landscape" role="img">
      <div className="art-sky" />
      <div className="sun-disc" />
      <div className="cloud cloud-one" /><div className="cloud cloud-two" /><div className="cloud cloud-three" />
      <div className="cloud-shade shade-one" /><div className="cloud-shade shade-two" />
      <div className="art-caption"><span>SNIPPY POSTAL SERVICE</span><span>NO. 001&nbsp; · &nbsp;EST. NOW</span></div>
      <div className="art-stamp"><span>GO</span><small>FARTHER</small></div>
      <div className="art-url"><span>↗</span> Small things travel.</div>
    </div>
  );
}

export default function Home() {
  const [url, setUrl] = useState("");
  const [alias, setAlias] = useState("");
  const [links, setLinks] = useState(initialLinks);
  const [notice, setNotice] = useState("");
  const [query, setQuery] = useState("");

  function shorten(event) {
    event.preventDefault();
    setNotice("");
    let parsed;
    try {
      parsed = new URL(url.trim());
      if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Only web links are supported.");
    } catch {
      setNotice("Add a full web address starting with https://");
      return;
    }
    const chosenAlias = alias.trim().toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 24);
    const slug = chosenAlias || Math.random().toString(36).slice(2, 8);
    if (links.some((link) => link.slug === slug)) {
      setNotice("That little name is already in your list. Try another one.");
      return;
    }
    // Local preview only. Replace this with your authenticated backend request when ready.
    setLinks((current) => [{ slug, target: parsed.hostname + parsed.pathname, clicks: "0", tint: "blue", icon: "↗", time: "Just now" }, ...current]);
    setUrl("");
    setAlias("");
    setNotice(`snippy.link/${slug} is ready to preview`);
  }

  async function copyLink(slug) {
    try {
      await navigator.clipboard.writeText(`https://snippy.link/${slug}`);
      setNotice(`Copied snippy.link/${slug}`);
    } catch {
      setNotice("Clipboard access is unavailable in this browser.");
    }
  }

  const visibleLinks = links.filter((link) => `${link.slug} ${link.target}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <main className="dispatch-page" id="top">
      <header className="dispatch-header">
        <a className="dispatch-logo" href="#top" aria-label="Snippy Post home"><span className="logo-pixel">S</span><span>snippy<small>POSTAL SERVICE</small></span></a>
        <div className="header-postmark"><span className="postmark-star">✳</span> INDEPENDENT LINK DELIVERY <span>·</span> EVERYWHERE, INSTANTLY</div>
        <a className="archive-link" href="#links">THE OUTBOX <span>↘</span></a>
      </header>

      <section className="dispatch-hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> THE INTERNET POST OFFICE&nbsp; / &nbsp;OPEN</div>
          <h1>Small things.<br /><em>Sent far.</em></h1>
          <p className="intro-text">A long URL is a lot to carry. Give it a shorter address, then send it wherever good things go.</p>
          <div className="hero-coordinate"><span>✳</span> YOUR FRIENDLY NEIGHBORHOOD URL SHORTENER <span className="hero-coordinate-rule" /></div>
        </div>
        <HalftoneArt />
        <div className="hero-index">01 <span>—</span> A BETTER WAY TO SEND A LINK</div>
      </section>

      <section className="compose-area" aria-labelledby="shorten-heading">
        <div className="compose-label"><span className="section-index">01 / PREPARE</span><span className="perforation" /><span className="label-copy">YOUR NEXT<br />LITTLE DISPATCH</span><span className="label-arrow">↘</span></div>
        <div className="shorten-panel">
          <div className="panel-heading"><div><div className="eyebrow muted">FIRST, THE LONG VERSION</div><h2 id="shorten-heading">Where are we <em>going?</em></h2></div><span className="sparkle"><Icon name="spark" size={23} /></span></div>
          <form onSubmit={shorten}>
            <label className="sr-only" htmlFor="long-url">Paste your long URL</label>
            <div className="url-input-wrap"><Icon name="link" size={19} /><input id="long-url" type="url" inputMode="url" autoComplete="url" maxLength={2048} placeholder="Paste a long link here…" value={url} onChange={(e) => setUrl(e.target.value)} required /><span className="input-hint">HTTP / HTTPS</span></div>
            <div className="form-bottom"><label className="alias-label" htmlFor="custom-alias"><span>snippy.link /</span><input id="custom-alias" type="text" autoComplete="off" maxLength={48} pattern="[A-Za-z0-9-]*" placeholder="give-it-a-name" value={alias} onChange={(e) => setAlias(e.target.value)} /><span className="optional">OPTIONAL</span></label><button className="shorten-button" type="submit">Send it along <Icon name="arrow" size={16} /></button></div>
          </form>
          <div className="form-foot"><span>✳ &nbsp;No account needed to try the press.</span><span>Your links stay yours.</span></div>
          {notice && <p className="notice" role="status">{notice}</p>}
        </div>
        <div className="compose-note"><span className="note-seal">S</span><span>GOOD THINGS<br />DON’T NEED<br />LONG ADDRESSES.</span></div>
      </section>

      <section className="links-section" id="links">
        <div className="links-heading"><div><div className="eyebrow muted">RECENTLY SENT&nbsp; · &nbsp;{links.length.toString().padStart(2, "0")} PIECES</div><h2>Your outbox<span className="heading-period">.</span></h2></div><label className="search-box"><Icon name="search" size={16} /><input type="search" placeholder="Find a dispatch" aria-label="Search links" value={query} onChange={(e) => setQuery(e.target.value)} /></label></div>
        <div className="links-table">
          {visibleLinks.length ? visibleLinks.map((link, index) => <article className="link-row" key={link.slug}><span className={`link-icon ${link.tint}`}>{link.icon}</span><span className="row-number">{String(index + 1).padStart(2, "0")}</span><div className="link-info"><div className="link-short">snippy.link/{link.slug}<a href="#links" aria-label={`Open ${link.slug}`}><Icon name="arrow" size={12} /></a></div><div className="link-target">{link.target}</div></div><div className="link-clicks"><b>{link.clicks}</b><span>ARRIVALS</span></div><div className="link-time">{link.time}</div><div className="row-actions"><button onClick={() => copyLink(link.slug)} aria-label={`Copy snippy.link/${link.slug}`}><Icon name="copy" size={16} /></button><button aria-label={`More options for ${link.slug}`}><span>···</span></button></div></article>) : <div className="empty-state">Nothing in this pigeonhole. Try another search.</div>}
        </div>
      </section>

      <footer className="footer" id="about"><span>SNIPPY POSTAL SERVICE <b>✳</b> SMALL LINKS, BIG JOURNEYS</span><span>TAKE THE SCENIC ROUTE&nbsp; ↗</span></footer>
    </main>
  );
}
