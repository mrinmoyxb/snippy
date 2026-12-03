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
    <div className="art-card" aria-label="Abstract cobalt halftone cloud illustration" role="img">
      <div className="art-sky" />
      <div className="sun-disc" />
      <div className="cloud cloud-one" /><div className="cloud cloud-two" /><div className="cloud cloud-three" />
      <div className="cloud-shade shade-one" /><div className="cloud-shade shade-two" />
      <div className="art-caption"><span>THE INTERNET, A LITTLE LIGHTER</span><span>ISSUE Nº 01&nbsp; · &nbsp;2026</span></div>
      <div className="art-url"><span>↗</span> A good link goes a long way.</div>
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
    <main className="app-shell">
      <aside className="rail">
        <a className="brand-mark" href="#top" aria-label="Snippy home"><span className="brand-symbol">s</span></a>
        <div className="rail-rule" />
        <button className="rail-button active" aria-label="Links"><Icon name="link" /></button>
        <button className="rail-button" aria-label="Analytics"><Icon name="chart" /></button>
        <button className="rail-button" aria-label="Domains"><Icon name="globe" /></button>
        <div className="rail-bottom"><span className="avatar">M</span></div>
      </aside>

      <section className="main-column" id="top">
        <header className="topbar">
          <a className="wordmark" href="#top">snippy<span>®</span></a>
          <nav className="top-links" aria-label="Main navigation"><a className="current" href="#links">Your links</a><a href="#about">The little details</a></nav>
          <button className="profile-button"><span className="avatar avatar-small">M</span><span>Mira’s space</span><span className="chevron">⌄</span></button>
          <button className="mobile-menu" aria-label="Open menu"><Icon name="menu" /></button>
        </header>

        <section className="intro-row">
          <div className="intro-copy">
            <div className="eyebrow"><span className="live-dot" /> YOUR LITTLE CORNER OF THE INTERNET</div>
            <h1>Good links.<br /><em>Better stories.</em></h1>
            <p className="intro-text">A home for the things you find worth sharing. Make them shorter, make them yours, send them out into the world.</p>
            <div className="intro-note"><span className="note-line" /><span>3 links out in the world <b>·</b> looking good</span></div>
          </div>
          <HalftoneArt />
        </section>

        <section className="shorten-panel" aria-labelledby="shorten-heading">
          <div className="panel-heading"><div><div className="eyebrow muted">START WITH A LINK</div><h2 id="shorten-heading">Let’s make it <em>little.</em></h2></div><span className="sparkle"><Icon name="spark" size={23} /></span></div>
          <form onSubmit={shorten}>
            <label className="sr-only" htmlFor="long-url">Paste your long URL</label>
            <div className="url-input-wrap"><Icon name="link" size={19} /><input id="long-url" type="url" inputMode="url" autoComplete="url" maxLength={2048} placeholder="Paste a long link here…" value={url} onChange={(e) => setUrl(e.target.value)} required /><span className="input-hint">HTTPS only</span></div>
            <div className="form-bottom"><label className="alias-label" htmlFor="custom-alias"><span>snippy.link /</span><input id="custom-alias" type="text" autoComplete="off" maxLength={48} pattern="[A-Za-z0-9-]*" placeholder="your-own-little-name" value={alias} onChange={(e) => setAlias(e.target.value)} /><span className="optional">OPTIONAL</span></label><button className="shorten-button" type="submit">Make it snippy <Icon name="arrow" size={16} /></button></div>
          </form>
          <div className="form-foot"><span>✳ &nbsp;Your links stay yours. Always.</span><span>By shortening, you agree to use links kindly.</span></div>
          {notice && <p className="notice" role="status">{notice}</p>}
        </section>

        <section className="links-section" id="links">
          <div className="links-heading"><div><div className="eyebrow muted">OUT IN THE WORLD</div><h2>Your links <span className="count-pill">{links.length.toString().padStart(2, "0")}</span></h2></div><div className="list-tools"><label className="search-box"><Icon name="search" size={16} /><input type="search" placeholder="Find a link…" aria-label="Search links" value={query} onChange={(e) => setQuery(e.target.value)} /></label><button className="add-button" onClick={() => document.getElementById("long-url")?.focus()} aria-label="Add a link"><Icon name="plus" size={18} /></button></div></div>
          <div className="links-table"><div className="table-labels"><span>LINK / DESTINATION</span><span>CLICKS</span><span>CREATED</span><span /></div>
            {visibleLinks.length ? visibleLinks.map((link) => <article className="link-row" key={link.slug}><span className={`link-icon ${link.tint}`}>{link.icon}</span><div className="link-info"><div className="link-short">snippy.link/{link.slug}<a href="#links" aria-label={`Open ${link.slug}`}><Icon name="arrow" size={12} /></a></div><div className="link-target">{link.target}</div></div><div className="link-clicks"><b>{link.clicks}</b><span>clicks</span></div><div className="link-time">{link.time}</div><div className="row-actions"><button onClick={() => copyLink(link.slug)} aria-label={`Copy snippy.link/${link.slug}`}><Icon name="copy" size={16} /></button><button aria-label={`More options for ${link.slug}`}><span>···</span></button></div></article>) : <div className="empty-state">No little links found. Try another search.</div>}
          </div>
          <a className="view-all" href="#links">A little more about your links <span>↗</span></a>
        </section>

        <footer className="footer" id="about"><span>Made with care, for the things you share. <b>✳</b></span><span>SNIPPY STUDIO &nbsp;·&nbsp; 2026</span></footer>
      </section>
    </main>
  );
}
