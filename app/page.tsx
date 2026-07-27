"use client";

import { useState } from "react";

const pillars = [
  ["01", "Think deeply", "Inquiry-led classrooms turn curiosity into confident, original thought."],
  ["02", "Grow wholly", "Arts, sport, service and academics belong to one connected learning experience."],
  ["03", "Lead kindly", "Students learn to act with courage, empathy and a strong sense of community."],
];

const events = [
  { date: "22–23", month: "JUL", title: "Synapse 2026", type: "Ideas & Innovation", image: "/images/event1.jpeg" },
  { date: "17", month: "JUL", title: "Laissez Faire", type: "Student Leadership", image: "/images/hero.jpg" },
  { date: "13–15", month: "JUL", title: "Inter-School Tennis", type: "Sport", image: "/images/event2.jpeg" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <div className="announcement"><span>ADMISSIONS</span> Applications and information for the 2026–27 academic year <a href="#admissions">Explore admissions <b>↗</b></a></div>
      <header className="nav">
        <a className="brand" href="#top" aria-label="Vasant Valley School home">
          <span className="brandMark">VV</span>
          <span>VASANT VALLEY<small>SCHOOL · NEW DELHI</small></span>
        </a>
        <nav className={menuOpen ? "navLinks open" : "navLinks"} aria-label="Main navigation">
          <a href="#about" onClick={() => setMenuOpen(false)}>Our School</a>
          <a href="#learning" onClick={() => setMenuOpen(false)}>Learning</a>
          <a href="#campus" onClick={() => setMenuOpen(false)}>Campus</a>
          <a href="#stories" onClick={() => setMenuOpen(false)}>Stories</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a className="navCta" href="#admissions" onClick={() => setMenuOpen(false)}>Admissions <span>↗</span></a>
        </nav>
        <button className="menu" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle menu"><span></span><span></span></button>
      </header>

      <section className="hero" id="top">
        <div className="heroImage" role="img" aria-label="Students learning together at Vasant Valley School" />
        <div className="heroShade" />
        <div className="heroContent">
          <p className="eyebrow light"><i /> New Delhi · Established 1990</p>
          <h1>Where curious minds<br /><em>find their way.</em></h1>
          <p className="heroCopy">An inclusive learning community where every child is known, challenged and inspired to become fully themselves.</p>
          <div className="heroActions"><a className="button lightButton" href="#about">Discover our school <span>→</span></a><a className="textLink" href="#campus"><span className="play">▶</span> Experience a day at VVS</a></div>
        </div>
        <div className="heroFoot"><span>Scroll to explore</span><div /><p><b>8</b> acres of learning<br />in the heart of Delhi</p></div>
      </section>

      <section className="intro" id="about">
        <div className="sectionNo">01 <span>/</span> OUR PHILOSOPHY</div>
        <div className="introMain">
          <p className="eyebrow"><i /> Excellence in deed</p>
          <h2>Education isn’t preparation<br />for life. <em>It is life itself.</em></h2>
          <div className="introGrid">
            <p className="lead">We believe childhood deserves more than a syllabus. It deserves room to question, to make, to stumble, to care—and to find joy in understanding.</p>
            <div><p>Since 1990, Vasant Valley has nurtured independent minds through a process-focused education rooted in ethical values, original thinking and global citizenship.</p><a className="underLink" href="#learning">Our vision & philosophy <span>↗</span></a></div>
          </div>
        </div>
      </section>

      <section className="pillars" id="learning">
        {pillars.map(([n,title,copy]) => <article className="pillar" key={n}><span>{n}</span><div className="orb" aria-hidden="true">{n === "01" ? "✦" : n === "02" ? "◌" : "◎"}</div><h3>{title}</h3><p>{copy}</p><a href="#campus" aria-label={`Learn about ${title}`}>↗</a></article>)}
      </section>

      <section className="campus" id="campus">
        <div className="campusVisual"><img src="/images/campus.png" alt="Students in the green Vasant Valley campus" /><div className="imageNote"><b>8 acres</b><span>One living classroom</span></div></div>
        <div className="campusCopy">
          <div className="sectionNo">02 <span>/</span> A DAY AT VVS</div>
          <p className="eyebrow"><i /> Beyond four walls</p>
          <h2>A campus designed<br />for <em>discovery.</em></h2>
          <p>Open courtyards, shaded walkways, studios, laboratories and playing fields create an environment where movement, conversation and reflection are part of every school day.</p>
          <ul><li><b>01</b> Learning across the entire campus</li><li><b>02</b> Spaces shaped around every age</li><li><b>03</b> Nature woven into daily life</li></ul>
          <a className="button darkButton" href="#stories">Explore our campus <span>→</span></a>
        </div>
      </section>

      <section className="experience">
        <div><p className="eyebrow light"><i /> The Vasant Valley experience</p><h2>Whole people.<br /><em>Not just good students.</em></h2></div>
        <div className="experienceWords">{["CEREBRAL","SOCIAL","PHYSICAL","SPIRITUAL","EMOTIONAL","ENVIRONMENTAL","CREATIVE","ETHICAL"].map((x,i)=><span key={x} className={i===0?"active":""}>{String(i+1).padStart(2,"0")} — {x}</span>)}</div>
      </section>

      <section className="stories" id="stories">
        <div className="storiesHead"><div><div className="sectionNo">03 <span>/</span> FROM THE VALLEY</div><h2>Life, <em>in motion.</em></h2></div><a className="underLink" href="https://www.vasantvalley.org/news-events/" target="_blank" rel="noreferrer">View all stories <span>↗</span></a></div>
        <div className="eventGrid">{events.map((event, i)=><article className="event" key={event.title}><div className="eventImage"><img src={event.image} alt="" /><span>0{i+1}</span></div><div className="eventMeta"><div><b>{event.date}</b><small>{event.month}</small></div><p>{event.type}</p></div><h3>{event.title}</h3><a href="https://www.vasantvalley.org/news-events/" target="_blank" rel="noreferrer" aria-label={`Read about ${event.title}`}>↗</a></article>)}</div>
      </section>

      <section className="admissions" id="admissions">
        <img src="/images/day.png" alt="Vasant Valley students sharing a joyful school day" />
        <div><p className="eyebrow light"><i /> Begin the journey</p><h2>Come, find your<br /><em>place in the valley.</em></h2><p>Choosing a school is choosing a community. Learn about our admissions process, meet our educators and discover what makes VVS feel like home.</p><a className="button lightButton" href="https://www.vasantvalley.org/admissions/" target="_blank" rel="noreferrer">Explore admissions <span>↗</span></a></div>
      </section>

      <footer id="contact">
        <div className="footerTop"><div className="footerBrand"><span className="brandMark">VV</span><h3>VASANT VALLEY<small>SCHOOL · NEW DELHI</small></h3><p>Nurturing independent minds since 1990.</p></div><div><b>EXPLORE</b><a href="#about">Our School</a><a href="#learning">Learning Experience</a><a href="#campus">Campus</a><a href="#stories">News & Events</a></div><div><b>CONNECT</b><a href="mailto:info@vasantvalley.edu.in">info@vasantvalley.edu.in</a><a href="tel:+911141767940">+91 11 4176 7940</a><a href="https://maps.google.com/?q=Vasant+Valley+School+New+Delhi" target="_blank" rel="noreferrer">Sector C, Vasant Kunj<br />New Delhi 110070</a></div><div className="newsletter"><b>THE VALLEY LETTER</b><p>Stories, ideas and updates from our community.</p><form onSubmit={(e)=>e.preventDefault()}><input type="email" placeholder="Your email address" aria-label="Email address" required /><button aria-label="Subscribe">→</button></form></div></div>
        <div className="footerBottom"><span>© 2026 Vasant Valley School</span><span>Redesign concept for Dettroin Internship Challenge</span><a href="#top">Back to top ↑</a></div>
      </footer>
    </main>
  );
}
