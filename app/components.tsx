"use client";

import Link from "next/link";
import { FormEvent, ReactNode, useEffect, useId, useRef, useState } from "react";

export const BOOKING_URL = "https://nextselfllc.hbportal.co/schedule/69c7d46bc8ed7c00285031d3";

export function MotionBoot({ children }: { children: ReactNode }) {
  const [expanding, setExpanding] = useState(false);
  const [booted, setBooted] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    const expandTimer = setTimeout(() => setExpanding(true), 1200);
    const bootTimer = setTimeout(() => {
      setBooted(true);
      requestAnimationFrame(() => root.classList.add("motion-ready"));
    }, 2000);

    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section"));
    sections.forEach((section) => section.classList.add("motion-section"));

    const reveal = (element: HTMLElement) => {
      element.classList.remove("reveal-pending");
      element.classList.add("is-visible");
    };
    const isNearViewport = (element: HTMLElement) => {
      const rect = element.getBoundingClientRect();
      return rect.bottom > -window.innerHeight * 0.08 && rect.top < window.innerHeight * 1.08;
    };
    elements.forEach((element) => {
      if (reduceMotion || isNearViewport(element)) reveal(element);
      else element.classList.add("reveal-pending");
    });
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          reveal(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.025, rootMargin: "14% 0px 14% 0px" },
    );
    elements.filter((element) => element.classList.contains("reveal-pending")).forEach((element) => observer.observe(element));

    // Progressive enhancement must never become an empty page if an observer stalls.
    const revealFallback = window.setTimeout(() => elements.forEach(reveal), 4200);

    let animationFrame = 0;
    let scrollFrame = 0;
    let activeSpotlight: HTMLElement | null = null;
    const resetSpotlight = (element: HTMLElement | null) => {
      if (!element) return;
      element.style.setProperty("--spot-x", "50%");
      element.style.setProperty("--spot-y", "50%");
    };
    const move = (event: PointerEvent) => {
      if (reduceMotion || !finePointer) return;
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        const x = event.clientX / window.innerWidth;
        const y = event.clientY / window.innerHeight;
        root.style.setProperty("--hero-light-x", `${46 + x * 18}%`);
        root.style.setProperty("--hero-light-y", `${18 + y * 22}%`);
        root.style.setProperty("--hero-shift-x", `${(x - 0.5) * 18}px`);
        root.style.setProperty("--hero-shift-y", `${(y - 0.5) * 12}px`);

        const spotlight = (event.target as HTMLElement).closest<HTMLElement>("[data-spotlight]");
        if (spotlight !== activeSpotlight) resetSpotlight(activeSpotlight);
        activeSpotlight = spotlight;
        if (!spotlight) return;
        const rect = spotlight.getBoundingClientRect();
        const localX = (event.clientX - rect.left) / rect.width;
        const localY = (event.clientY - rect.top) / rect.height;
        spotlight.style.setProperty("--spot-x", `${localX * 100}%`);
        spotlight.style.setProperty("--spot-y", `${localY * 100}%`);
      });
    };
    const leave = () => {
      resetSpotlight(activeSpotlight);
      activeSpotlight = null;
      root.style.setProperty("--hero-light-x", "64%");
      root.style.setProperty("--hero-light-y", "32%");
      root.style.setProperty("--hero-shift-x", "0px");
      root.style.setProperty("--hero-shift-y", "0px");
    };

    const updateScrollMotion = () => {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(() => {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        root.style.setProperty("--scroll-progress", `${Math.min(1, Math.max(0, window.scrollY / maxScroll))}`);
        sections.forEach((section) => {
          const rect = section.getBoundingClientRect();
          const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
          section.style.setProperty("--section-progress", `${progress}`);
          section.classList.toggle("is-motion-active", rect.top < window.innerHeight * 0.88 && rect.bottom > window.innerHeight * 0.12);
        });
      });
    };

    const motionPreferenceChanged = (event: MediaQueryListEvent) => {
      reduceMotion = event.matches;
      root.classList.toggle("reduce-motion", reduceMotion);
      if (reduceMotion) elements.forEach(reveal);
    };
    root.classList.toggle("reduce-motion", reduceMotion);
    updateScrollMotion();
    window.addEventListener("scroll", updateScrollMotion, { passive: true });
    window.addEventListener("resize", updateScrollMotion, { passive: true });
    motionQuery.addEventListener("change", motionPreferenceChanged);
    if (!reduceMotion && finePointer) {
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("mouseleave", leave);
    }

    const track = (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>("[data-track]");
      if (!target) return;
      window.dispatchEvent(new CustomEvent("nextself:analytics", {
        detail: { event: target.dataset.track, context: target.dataset.context ?? "site" },
      }));
    };
    document.addEventListener("click", track);
    return () => {
      observer.disconnect();
      window.clearTimeout(revealFallback);
      cancelAnimationFrame(animationFrame);
      cancelAnimationFrame(scrollFrame);
      document.removeEventListener("click", track);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", updateScrollMotion);
      window.removeEventListener("resize", updateScrollMotion);
      motionQuery.removeEventListener("change", motionPreferenceChanged);
      document.documentElement.removeEventListener("mouseleave", leave);
      resetSpotlight(activeSpotlight);
      clearTimeout(expandTimer);
      clearTimeout(bootTimer);
    };
  }, []);

  return (
    <>
      <div className={`preloader-overlay ${booted ? 'is-hidden' : ''} ${expanding ? 'is-expanding' : ''}`} aria-hidden="true">
        <div className="preloader-text">Next Self</div>
        <div className="preloader-line" />
      </div>
      <div className="scroll-progress" aria-hidden="true"><span /></div>
      {children}
    </>
  );
}

function KineticCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;
    let frame = 0;
    let width = 0;
    let height = 0;
    let targetX = 0;
    let targetY = 0;
    let pointerX = 0;
    let pointerY = 0;
    const pointCount = 72;
    const points = Array.from({ length: pointCount }, (_, index) => {
      const y = 1 - (index / (pointCount - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const angle = index * Math.PI * (3 - Math.sqrt(5));
      const shell = 165 + (index % 5) * 12;
      return { x: Math.cos(angle) * radius * shell, y: y * shell, z: Math.sin(angle) * radius * shell };
    });
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const pointerMove = (event: PointerEvent) => {
      targetX = event.clientX / window.innerWidth - 0.5;
      targetY = event.clientY / window.innerHeight - 0.5;
    };
    const draw = (time = 0) => {
      context.clearRect(0, 0, width, height);
      pointerX += (targetX - pointerX) * 0.035;
      pointerY += (targetY - pointerY) * 0.035;
      const yaw = time * 0.000075 + pointerX * 0.55;
      const pitch = -0.18 + Math.sin(time * 0.00019) * 0.07 + pointerY * 0.28;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosX = Math.cos(pitch);
      const sinX = Math.sin(pitch);
      const projected = points.map((point) => {
        const x1 = point.x * cosY - point.z * sinY;
        const z1 = point.x * sinY + point.z * cosY;
        const y1 = point.y * cosX - z1 * sinX;
        const z2 = point.y * sinX + z1 * cosX;
        const scale = 520 / (720 + z2);
        return { x: width * 0.73 + x1 * scale, y: height * 0.36 + y1 * scale, z: z2, scale };
      });
      for (let i = 0; i < projected.length; i += 1) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j += 1) {
          const b = projected[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance > 54) continue;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.strokeStyle = `rgba(245,200,66,${Math.max(0, (1 - distance / 54) * 0.13)})`;
          context.lineWidth = 0.7;
          context.stroke();
        }
      }
      projected.forEach((point, index) => {
        const depth = Math.max(0.18, Math.min(1, (point.z + 220) / 440));
        context.beginPath();
        context.arc(point.x, point.y, 0.8 + depth * 2.1 + (index % 9 === 0 ? 1.6 : 0), 0, Math.PI * 2);
        context.fillStyle = index % 9 === 0 ? `rgba(245,200,66,${0.5 + depth * 0.35})` : `rgba(248,244,238,${0.15 + depth * 0.42})`;
        context.fill();
      });
      if (!reduceMotion && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      reduceMotion = motionQuery.matches;
      draw(reduceMotion ? 8400 : performance.now());
    };
    const resized = () => { resize(); restart(); };
    motionQuery.addEventListener("change", restart);
    window.addEventListener("pointermove", pointerMove, { passive: true });
    window.addEventListener("resize", resized, { passive: true });
    resize();
    restart();
    return () => {
      cancelAnimationFrame(frame);
      motionQuery.removeEventListener("change", restart);
      window.removeEventListener("pointermove", pointerMove);
      window.removeEventListener("resize", resized);
    };
  }, []);
  return <canvas ref={canvasRef} className="kinetic-canvas" aria-hidden="true" />;
}

export function DepthScene() {
  return <div className="depth-scene" aria-hidden="true"><KineticCanvas /><span className="ambient-halo" /><span className="orbit-line orbit-line-one" /><span className="orbit-line orbit-line-two" /><span className="light-rail light-rail-one" /><span className="light-rail light-rail-two" /><span className="depth-plane depth-plane-one" /><span className="depth-plane depth-plane-two" /></div>;
}

export function CinematicReel() {
  const beats = [
    ["01", "Observe", "See the pattern beneath the noise."],
    ["02", "Frame", "Name the decision and its real trade-offs."],
    ["03", "Move", "Turn clarity into an accountable next step."],
  ];
  return <section className="cinematic-reel section-shell" aria-label="The NextSelf decision process"><div className="reel-stage"><div className="reel-media" data-reveal><img src="/images/indrasanan-krishnan.jpg" alt="Indrasanan Krishnan in a coaching and advisory portrait" width="978" height="803" loading="lazy" /><div className="reel-shutter" /><div className="reel-caption"><span>NextSelf field notes</span><strong>Human judgment<br />in motion.</strong></div><div className="reel-signal"><i /><span>Listening for the real signal</span></div></div><div className="reel-copy" data-reveal><Eyebrow>Inside the work</Eyebrow><h2>Observe.<br />Frame.<br /><span>Move.</span></h2><p>Good advisory is not static advice. It is a live loop: notice what matters, test the frame, make a decision, and learn from what happens next.</p><div className="reel-beats">{beats.map(([number, title, copy]) => <div key={number}><span>{number}</span><strong>{title}</strong><small>{copy}</small></div>)}</div></div></div></section>;
}

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link className={`brand ${inverse ? "brand-inverse" : ""}`} href="/" aria-label="NextSelf home">
      <span className="brand-mark" aria-hidden="true">N<span>→</span></span>
      <span className="brand-words"><strong>NextSelf</strong><small>Advisory | Coaching</small></span>
    </Link>
  );
}

const navItems = [
  ["Coaching", "/growth-transformation"],
  ["Startup advisory", "/startup-advisory"],
  ["Early career", "/early-career"],
  ["About", "/about"],
] as const;

export function Header({ inverse = false }: { inverse?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header ${inverse ? "header-inverse" : ""} ${open ? "menu-open" : ""} ${scrolled ? "is-scrolled" : ""}`}>
      <Brand inverse={inverse} />
      <nav className="desktop-nav" aria-label="Primary navigation">
        {navItems.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <Button href="/book" tone={inverse ? "amber" : "navy"} compact dataTrack="discovery_cta_clicked">Book a free call</Button>
      <button className="menu-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>
        <span /><span /><span />
      </button>
      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
        {navItems.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
        <Link className="mobile-contact" href="/method" onClick={() => setOpen(false)}>The method</Link>
        <Link className="mobile-book" href="/book" onClick={() => setOpen(false)} data-track="discovery_cta_clicked">Book a free call</Link>
      </nav>
    </header>
  );
}

export function Button({ href, children, tone = "navy", arrow = false, compact = false, dataTrack, context }: {
  href: string;
  children: ReactNode;
  tone?: "navy" | "amber" | "cream" | "outline";
  arrow?: boolean;
  compact?: boolean;
  dataTrack?: string;
  context?: string;
}) {
  const label = typeof children === "string" ? children : "Open";
  const className = `a-button a-button-${tone} ${compact ? "a-button-compact" : ""}`;
  const contents = <><span className="button-copy"><span>{children}</span><span aria-hidden="true">{label}</span></span>{arrow && <span className="button-arrow" aria-hidden="true">↗</span>}</>;
  if (/^https?:\/\//.test(href)) {
    return <a className={className} href={href} target="_blank" rel="noreferrer" data-track={dataTrack} data-context={context}>{contents}</a>;
  }
  return <Link className={className} href={href} data-track={dataTrack} data-context={context}>{contents}</Link>;
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}><span aria-hidden="true">■</span>{children}</p>;
}

export function CountUp({ end, suffix = "", duration = 1450 }: { end: number; suffix?: string; duration?: number }) {
  const spanRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const span = spanRef.current;
    if (!span) return;
    let frame = 0;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      const start = performance.now();
      const tick = (time: number) => {
        const progress = Math.min(1, (time - start) / duration);
        span.textContent = `${Math.round(end * (1 - Math.pow(1 - progress, 3)))}${suffix}`;
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      observer.disconnect();
    }, { threshold: 0.5 });
    observer.observe(span);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [duration, end, suffix]);
  return <span ref={spanRef}>0{suffix}</span>;
}

export function ProofTicker() {
  const items = ["30+ years leadership", "Four continents", "50+ enterprise programs", "20+ professionals coached", "Human judgment", "Candid challenge"];
  return <div className="proof-ticker" aria-label="Selected experience"><div>{[...items, ...items].map((item, index) => <span key={`${item}-${index}`}><i aria-hidden="true">N→</i>{item}</span>)}</div></div>;
}

export type Faq = { question: string; answer: string };

export function FaqList({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState(0);
  const prefix = useId().replaceAll(":", "");
  return <div className="faq-list">{items.map((item, index) => {
    const answerId = `${prefix}-answer-${index}`;
    const isOpen = open === index;
    return <article className={isOpen ? "faq-item is-open" : "faq-item"} key={item.question} data-reveal>
      <h3><button type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => setOpen(isOpen ? -1 : index)} data-track="faq_opened" data-context={item.question}>{item.question}<span aria-hidden="true">{isOpen ? "−" : "+"}</span></button></h3>
      <div id={answerId} className="faq-answer" hidden={!isOpen}><p>{item.answer}</p></div>
    </article>;
  })}</div>;
}

export type Plan = {
  name: string;
  label?: string;
  status?: string;
  price?: string;
  cadence?: string;
  description: string;
  features: string[];
  note?: string;
  available?: boolean;
  cta?: string;
};

export function PricingGrid({ plans, service }: { plans: Plan[]; service: string }) {
  const motionWords = ["Clarity", "Structure", "Accountability", "Momentum"];
  return <div className="pricing-stage">
    <div className="pricing-word-cloud" aria-hidden="true">{motionWords.map((word, index) => <span key={word} style={{ "--word-delay": `${index * 90}ms` } as React.CSSProperties}>{word}</span>)}</div>
    <div className={`pricing-grid pricing-${plans.length}`} data-reveal>{plans.map((plan, index) => {
      const featured = Boolean(plan.label);
      const roadmap = plan.available === false;
      return <article className={`price-card ${featured ? "featured" : ""} ${roadmap ? "roadmap" : ""}`} key={plan.name} data-spotlight style={{ "--delay": `${index * 100}ms` } as React.CSSProperties}>
        {plan.label && <b className="plan-badge">{plan.label}</b>}
        <div className="plan-top"><span>{String(index + 1).padStart(2, "0")}</span>{plan.status && <strong>{plan.status}</strong>}</div>
        <h3>{plan.name}</h3>
        {plan.price ? <div className="price"><strong>{plan.price}</strong>{plan.cadence && <small>{plan.cadence}</small>}</div> : <div className="roadmap-lines" aria-hidden="true"><i /><i /><i /></div>}
        <p>{plan.description}</p>
        {plan.features.length > 0 && <ul>{plan.features.map((feature) => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>}
        {plan.note && <p className="plan-note">{plan.note}</p>}
        {roadmap
          ? <span className="pricing-disabled" aria-disabled="true">{plan.cta ?? "Coming soon"}</span>
          : <Button href={BOOKING_URL} tone={featured ? "amber" : "navy"} dataTrack="honeybook_opened" context={service}>{plan.cta ?? "Book a free discovery call"}</Button>}
      </article>;
    })}</div>
  </div>;
}

export function FounderPanel({ compact = false }: { compact?: boolean }) {
  return <section className={`founder-panel ${compact ? "founder-panel-compact" : ""}`} data-reveal data-spotlight>
    <div className="founder-photo"><img src="/images/indrasanan-krishnan.jpg" alt="Indrasanan Krishnan, founder of NextSelf" width="978" height="803" loading="lazy" /></div>
    <div className="founder-copy"><Eyebrow>Meet your thinking partner</Eyebrow><h2>Experience without the ego.</h2><p>Indrasanan Krishnan is a senior executive leader turned coach and mentor. Across 30+ years, four continents, and five industries, he has led complex transformations, international teams, and enterprise programs—then brought that perspective into focused, personal work with leaders, founders, and early-career professionals.</p><div className="founder-tags"><span>Empathy</span><span>Structure</span><span>Discipline</span><span>Transform</span></div><Button href="/about" tone="cream" arrow>Read Indrasanan’s story</Button></div>
  </section>;
}

export function CtaBlock({ title = "Your next decision deserves a thoughtful conversation.", copy = "A free 30-minute discovery call is a chance to share what is changing, understand how NextSelf works, and decide together whether the fit is right.", context = "global" }: { title?: string; copy?: string; context?: string }) {
  return <section className="cta-block" data-reveal><div className="cta-surface" data-spotlight><div className="cta-kicker"><span>Free 30-minute call</span><span>No pressure. No generic pitch.</span></div><h2>{title}</h2><p>{copy}</p><Button href={BOOKING_URL} tone="amber" arrow dataTrack="honeybook_opened" context={context}>Choose a time</Button></div></section>;
}

export function ReferralNote() {
  return <aside className="referral-note" aria-label="NextSelf practice note"><span aria-hidden="true">N→</span><div><strong>Referral-led</strong><small>Personal work. Intentionally small.</small></div></aside>;
}

export function Footer() {
  return <footer className="footer"><div className="footer-main"><Brand inverse /><h2>Your better version<br />is your NextSelf.</h2><p>Morrisville, NC · serving Raleigh-Durham and remote clients worldwide.</p><a href="mailto:hello@nextselfcoach.com">hello@nextselfcoach.com</a></div><nav className="footer-nav" aria-label="Footer navigation"><div><strong>Work with me</strong><Link href="/growth-transformation">Growth & transformation</Link><Link href="/startup-advisory">Startup advisory</Link><Link href="/early-career">Early career</Link><Link href="/book">Book a free call</Link></div><div><strong>NextSelf</strong><Link href="/method">Method</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/results">Results approach</Link></div><div><strong>Information</strong><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/coaching-disclaimer">Coaching disclaimer</Link></div></nav><small>© {new Date().getFullYear()} NextSelf LLC. Advisory | Coaching.</small></footer>;
}

export function PageFrame({ children, note = true }: { children: ReactNode; note?: boolean }) {
  return <MotionBoot><a className="skip-link" href="#main-content">Skip to content</a><div className="inner-page"><Header />{children}<Footer /></div>{note && <ReferralNote />}</MotionBoot>;
}

export function ContactForm() {
  const [message, setMessage] = useState("");
  const [ready, setReady] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setReady(true); };
  return <form className="contact-form" onSubmit={submit}><label htmlFor="contact-name">Full name<input id="contact-name" name="name" autoComplete="name" required /></label><label htmlFor="contact-email">Email address<input id="contact-email" name="email" type="email" autoComplete="email" required /></label><label htmlFor="contact-interest">What would you like to discuss?<select id="contact-interest" name="interest" defaultValue=""><option value="" disabled>Select an area</option><option>Growth & transformation coaching</option><option>Startup advisory</option><option>Early-career session</option><option>Something else</option></select></label><label htmlFor="contact-message">A little context<textarea id="contact-message" name="message" value={message} onChange={(event) => setMessage(event.target.value)} required /></label><button className="a-button a-button-navy" type="submit"><span className="button-copy"><span>Prepare message</span><span aria-hidden="true">Prepare message</span></span><span className="button-arrow" aria-hidden="true">↗</span></button>{ready && <p className="form-status" role="status">Your note is ready. <a href={`mailto:hello@nextselfcoach.com?subject=NextSelf enquiry&body=${encodeURIComponent(message)}`}>Open it in your email app</a> to send it securely.</p>}</form>;
}
