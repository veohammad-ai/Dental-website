"use client";

import { FormEvent, PointerEvent, useEffect, useRef, useState } from "react";

type Doctor = { name: string; role: string; image: string; experience: string; bio: string; focus: string[] };

const doctors: Doctor[] = [
  { name: "Dr. Amara Khan", role: "Cosmetic Dentistry", image: "/doctor-amara.jpg", experience: "12 years experience", bio: "Known for subtle, face-led smile design that looks beautifully natural—not overdone.", focus: ["Veneers", "Whitening", "Smile design"] },
  { name: "Dr. Zayan Mir", role: "Implant Specialist", image: "/doctor-zayan.jpg", experience: "15 years experience", bio: "Combines digital planning and minimally invasive techniques for predictable implant care.", focus: ["Implants", "Oral surgery", "Full arch"] },
  { name: "Dr. Sana Rehman", role: "Orthodontist", image: "/doctor-sana.jpg", experience: "10 years experience", bio: "Creates confident smiles with modern, discreet orthodontics for teens and adults.", focus: ["Clear aligners", "Braces", "Bite care"] },
  { name: "Dr. Rayan Ali", role: "Restorative Dentistry", image: "/doctor-rayan.jpg", experience: "9 years experience", bio: "A detail-focused restorative dentist who makes complex treatment feel calm and clear.", focus: ["Crowns", "Root canals", "Digital restorations"] },
];

const services = [
  { no: "01", title: "Smile Design", image: "/tooth-hero.png", text: "A facially driven plan for balanced shape, colour and proportion." },
  { no: "02", title: "Dental Implants", image: "/digital-scanner.jpg", text: "Digitally planned tooth replacement designed for comfort and longevity." },
  { no: "03", title: "Clear Aligners", image: "/doctor-sana.jpg", text: "Discreet, removable alignment with a preview of your future smile." },
  { no: "04", title: "Teeth Whitening", image: "/tooth-hero.png", text: "Clinically supervised brightening with enamel-conscious protocols." },
  { no: "05", title: "Same-Day Crowns", image: "/digital-scanner.jpg", text: "Scan, design and restore with fewer visits and no messy impressions." },
  { no: "06", title: "Gentle Family Care", image: "/team-cinematic.jpg", text: "Preventive and restorative care for every generation of your family." },
];

const steps = [
  ["01", "Listen", "We learn what you want to change—and what you never want to lose."],
  ["02", "Scan", "A comfortable digital scan builds an exact 3D map of your smile."],
  ["03", "Preview", "See a clear treatment plan and visual outcome before you decide."],
  ["04", "Create", "Your treatment is delivered with precision, comfort and constant care."],
];

const reviews = [
  ["/review-hira.jpg", "Hira Malik", "Smile makeover", "I felt listened to from the first consultation. The result is brighter, balanced and still completely me."],
  ["/review-usman.jpg", "Usman Farooq", "Dental implants", "Every step was explained clearly. The whole experience felt calm, modern and genuinely caring."],
  ["/review-sara.jpg", "Sara Ahmed", "Clear aligners", "The digital preview gave me confidence. Appointments were on time and the team was wonderful."],
];

export default function Home() {
  const [activeDoctor, setActiveDoctor] = useState(0);
  const [spotlightDoctor, setSpotlightDoctor] = useState<Doctor | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [filmPlaying, setFilmPlaying] = useState(true);
  const [tooth, setTooth] = useState({ x: -6, y: 12, scroll: 0 });
  const filmRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const onScroll = () => setTooth((t) => ({ ...t, scroll: Math.min(window.scrollY * 0.045, 26) }));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const video = filmRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    const startFilm = () => video.play().then(() => setFilmPlaying(true)).catch(() => setFilmPlaying(false));
    if (video.readyState >= 3) startFilm();
    video.addEventListener("canplay", startFilm, { once: true });
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && video.paused) startFilm();
    }, { threshold: 0.2 });
    observer.observe(video);
    return () => { video.removeEventListener("canplay", startFilm); observer.disconnect(); };
  }, []);

  const moveTooth = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setTooth((t) => ({ ...t, x: ((event.clientY - rect.top) / rect.height - 0.5) * -20, y: ((event.clientX - rect.left) / rect.width - 0.5) * 25 }));
  };

  return (
    <main>
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Lumina Dental Studio home"><span className="brand-mark">L</span><span>LUMINA <small>DENTAL STUDIO</small></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? "×" : "☰"}</button>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}><a href="#doctors">Doctors</a><a href="#services">Treatments</a><a href="#technology">Technology</a><a href="#reviews">Stories</a></div>
        <a className="nav-cta" href="#booking">Book a visit <span>↗</span></a>
      </nav>

      <section id="top" className="hero" onPointerMove={moveTooth}>
        <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
        <div className="hero-copy">
          <p className="eyebrow"><span/> Advanced dentistry · Human care</p>
          <h1>Your smile,<br/><em>beautifully</em> understood.</h1>
          <p className="hero-lede">Precision-led dentistry in a space designed to make you feel at ease—from first conversation to final smile.</p>
          <div className="hero-actions"><a className="button primary" href="#booking">Plan my smile <span>↗</span></a><a className="text-link" href="#experience">Explore the studio <span>↓</span></a></div>
          <div className="hero-proof"><div className="proof-faces"><span>AK</span><span>ZM</span><span>SR</span></div><p><b>4.9</b> average patient rating<br/><small>from 600+ smile stories</small></p></div>
        </div>
        <div className="tooth-stage" aria-label="Interactive 3D tooth — move your pointer">
          <div className="tooth-glow"/><div className="tooth-wrap" style={{ transform: `translate3d(0, ${tooth.scroll}px, 70px) rotateX(${tooth.x}deg) rotateY(${tooth.y}deg) rotateZ(-7deg)` }}><img src="/tooth-hero.png" alt="Photorealistic floating healthy molar"/><span className="tooth-shadow"/></div>
          <div className="tooth-label"><span>01</span><p>Interactive smile object<br/><small>move your pointer</small></p></div>
        </div>
        <div className="hero-rail"><span>Karachi · Pakistan</span><i/><span>Scroll to discover</span></div>
      </section>

      <section id="experience" className="film-section section-pad">
        <div className="section-heading light"><p className="eyebrow"><span/> The Lumina experience</p><h2>A different kind<br/>of dental visit.</h2><p>Quiet confidence. Modern precision. A team that talks with you, not at you.</p></div>
        <div className="film-frame"><video ref={filmRef} autoPlay muted loop playsInline preload="auto" poster="/team-cinematic.jpg" onPlay={() => setFilmPlaying(true)} onPause={() => setFilmPlaying(false)} aria-label="Lumina dental team talking while entering the clinic"><source src="/team-film-v3.mp4" type="video/mp4"/></video><div className="film-shade"/><div className="film-grain"/><button className="play-button" aria-label={filmPlaying ? "Pause studio film" : "Play studio film"} onClick={() => { const video = filmRef.current; if (!video) return; if (video.paused) { video.play().then(() => setFilmPlaying(true)).catch(() => setFilmPlaying(false)); } else { video.pause(); } }}><span>{filmPlaying ? "Ⅱ" : "▶"}</span></button><div className="film-caption"><span>THE STUDIO FILM</span><p>From team conversation to clinic arrival</p></div><div className="film-time"><span className={filmPlaying ? "pulse" : ""}/> {filmPlaying ? "PLAYING" : "TAP TO PLAY"}&nbsp;&nbsp; 00:10</div></div>
      </section>

      <section id="doctors" className="doctors-section section-pad">
        <div className="section-heading"><p className="eyebrow"><span/> Your care team</p><h2>Expert hands.<br/><em>Thoughtful hearts.</em></h2><p>Drag to explore, then choose a doctor to learn more.</p></div>
        <div className="doctor-explorer">
          <div className="doctor-track">
            {doctors.map((doctor, index) => <button className={`doctor-card ${activeDoctor === index ? "active" : ""}`} key={doctor.name} onClick={() => { setActiveDoctor(index); setSpotlightDoctor(doctor); }}><img src={doctor.image} alt={doctor.name}/><span className="doctor-index">0{index + 1}</span><div><p>{doctor.role}</p><h3>{doctor.name}</h3><small>Tap to view profile ↗</small></div></button>)}
          </div>
          <aside className="doctor-panel"><p className="mini-label">Selected specialist</p><h3>{doctors[activeDoctor].name}</h3><h4>{doctors[activeDoctor].role}</h4><p>{doctors[activeDoctor].bio}</p><div className="doctor-meta"><span>{doctors[activeDoctor].experience}</span>{doctors[activeDoctor].focus.map((item) => <span key={item}>{item}</span>)}</div><button onClick={() => setSpotlightDoctor(doctors[activeDoctor])}>View full profile <span>↗</span></button></aside>
        </div>
      </section>

      <section className="reason-section section-pad">
        <div className="reason-title"><p>THE PEOPLE</p><h2>The reason<br/>behind your <em>smile.</em></h2></div>
        <div className="team-stage">
          {doctors.map((doctor, index) => <button className={`team-person person-${index + 1}`} key={doctor.name} onClick={() => setSpotlightDoctor(doctor)} aria-label={`View ${doctor.name}`}><img src={doctor.image} alt=""/><span>{doctor.name.split(" ")[1]}</span></button>)}
          <div className="team-instruction"><span>+</span> Select a person<br/>to step into the light</div>
        </div>
      </section>

      <section id="services" className="services-section section-pad">
        <div className="section-heading"><p className="eyebrow"><span/> What we do</p><h2>Care shaped<br/>around <em>you.</em></h2><p>Explore treatment options built around comfort, clarity and natural results.</p></div>
        <div className="services-grid">
          {services.map((service) => <article className="service-card" key={service.title} tabIndex={0}><div className="service-image"><img src={service.image} alt={`${service.title} dental treatment`}/><span>Explore treatment ↗</span></div><div className="service-copy"><span className="service-no">{service.no}</span><h3>{service.title}</h3><p>{service.text}</p></div></article>)}
        </div>
      </section>

      <section id="technology" className="technology-section section-pad">
        <div className="tech-image"><img src="/digital-scanner.jpg" alt="Digital intraoral scanner in a modern dental suite"/><span>Precision you can see</span></div>
        <div className="tech-copy"><p className="eyebrow"><span/> Technology, made human</p><h2>Meet your smile<br/><em>before treatment.</em></h2><p>Our digital intraoral scanner creates a detailed 3D model in minutes—without traditional impressions. Together, we can examine, plan and preview your care on screen.</p><div className="tech-stats"><div><b>&lt; 5 min</b><span>comfortable scan</span></div><div><b>3D</b><span>treatment preview</span></div><div><b>0</b><span>messy impressions</span></div></div><button>Discover our technology <span>↗</span></button></div>
      </section>

      <section className="process-section section-pad">
        <div className="process-intro"><p className="eyebrow"><span/> Your journey</p><h2>First visit to<br/><em>perfect smile.</em></h2><p>A clear path, shared decisions and no surprises.</p></div>
        <div className="process-list">{steps.map(([no, title, text]) => <article key={no}><span>{no}</span><h3>{title}</h3><p>{text}</p><i/></article>)}</div>
      </section>

      <section id="reviews" className="reviews-section section-pad">
        <div className="section-heading light"><p className="eyebrow"><span/> Patient stories</p><h2>Real smiles.<br/><em>Real confidence.</em></h2><div className="rating-big">4.9 <small>★★★★★<br/>600+ verified visits</small></div></div>
        <div className="review-cards">{reviews.map(([image, name, treatment, quote]) => <article key={name}><div className="quote">“</div><p>{quote}</p><footer><img src={image} alt={`${name}, Lumina Dental patient`}/><div><b>{name}</b><small>{treatment}</small></div><i>★★★★★</i></footer></article>)}</div>
      </section>

      <section className="why-section section-pad">
        <div className="why-copy"><p className="eyebrow"><span/> Why Lumina</p><h2>Good dentistry<br/>feels <em>different.</em></h2><p>We designed every part of the experience around one belief: the best care is both technically excellent and deeply human.</p><a href="#booking">Experience Lumina <span>↘</span></a></div>
        <div className="why-list"><article><b>01</b><div><h3>Care without pressure</h3><p>Clear choices, transparent plans and time to decide.</p></div></article><article><b>02</b><div><h3>Precision without discomfort</h3><p>Digital-first tools and gentle clinical techniques.</p></div></article><article><b>03</b><div><h3>Results that look like you</h3><p>Natural, balanced dentistry guided by your features.</p></div></article></div>
      </section>

      <section id="booking" className="booking-section section-pad">
        <div className="booking-copy"><p className="eyebrow"><span/> Begin your visit</p><h2>Let’s talk about<br/>your <em>smile.</em></h2><p>Tell us a little about what brings you in. Our care coordinator will contact you to find the right appointment.</p><div className="contact-line"><span>Call</span><a href="tel:+922134567890">+92 21 3456 7890</a></div><div className="contact-line"><span>Visit</span><p>Clifton, Karachi · Mon—Sat</p></div></div>
        {sent ? <div className="success-card"><span>✓</span><h3>Thank you.</h3><p>Your visit request is with our care team. We’ll be in touch shortly.</p><button onClick={() => setSent(false)}>Send another request</button></div> : <form onSubmit={(e: FormEvent) => { e.preventDefault(); setSent(true); }}><label>Your name<input required placeholder="Full name"/></label><label>Phone number<input required type="tel" placeholder="03XX XXX XXXX"/></label><label>Email address<input type="email" placeholder="you@email.com"/></label><label>What can we help with?<select defaultValue=""><option value="" disabled>Select a treatment</option>{services.map(s => <option key={s.title}>{s.title}</option>)}</select></label><label className="full">Anything you’d like us to know?<textarea placeholder="Tell us about your concern or preferred time…"/></label><button className="full" type="submit">Request my consultation <span>↗</span></button><small className="full">By submitting, you agree to be contacted about your appointment.</small></form>}
      </section>

      <footer className="footer"><div><a className="brand footer-brand" href="#top"><span className="brand-mark">L</span><span>LUMINA <small>DENTAL STUDIO</small></span></a><p>Advanced dentistry.<br/>Beautifully human.</p></div><div><span>Explore</span><a href="#doctors">Doctors</a><a href="#services">Treatments</a><a href="#technology">Technology</a><a href="#reviews">Stories</a></div><div><span>Visit</span><p>Clifton, Karachi<br/>Monday—Saturday<br/>9:00am—7:00pm</p></div><div><span>Connect</span><a href="#booking">Book a visit</a><a href="tel:+922134567890">Call the studio</a><a href="mailto:hello@luminadental.pk">Email us</a></div><div className="footer-bottom"><p>© 2026 Lumina Dental Studio</p><p>Care, crafted with intention.</p><a href="#top">Back to top ↑</a></div></footer>

      {spotlightDoctor && <div className="modal" role="dialog" aria-modal="true" onClick={() => setSpotlightDoctor(null)}><div className="modal-card" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setSpotlightDoctor(null)} aria-label="Close profile">×</button><img src={spotlightDoctor.image} alt={spotlightDoctor.name}/><div><p className="mini-label">{spotlightDoctor.role}</p><h2>{spotlightDoctor.name}</h2><h4>{spotlightDoctor.experience}</h4><p>{spotlightDoctor.bio}</p><div className="doctor-meta">{spotlightDoctor.focus.map((item) => <span key={item}>{item}</span>)}</div><a href="#booking" onClick={() => setSpotlightDoctor(null)}>Book with {spotlightDoctor.name.split(" ")[1]} <span>↗</span></a></div></div></div>}
    </main>
  );
}
