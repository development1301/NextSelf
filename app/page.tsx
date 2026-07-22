"use client";

import { BOOKING_URL, Button, CinematicReel, CountUp, CtaBlock, DepthScene, Eyebrow, FaqList, Footer, Header, MotionBoot, PricingGrid, ProofTicker, ReferralNote } from "./components";
import { audiences, coachingPlans, homeFaqs } from "./site-data";

const heroCards = ["Career crossroads", "Product–market fit", "Leadership", "Rituals & rewires", "Pricing strategy", "Relationships", "Career launch"];
const principles = [
  ["01", "Empathy", "Understand the person, the context, and the signals beneath the surface."],
  ["02", "Structure", "Turn complexity into a clear frame, an honest choice, and a useful next step."],
  ["03", "Discipline", "Build the cadence and accountability that turns intention into progress."],
  ["04", "Transform", "Create change that lasts without asking you to become someone else."],
];

export default function Home() {
  return <MotionBoot><a className="skip-link" href="#main-content">Skip to content</a><main id="main-content" className="home-page">
    <Header inverse />
    <section className="hero">
      <DepthScene />
      <div className="hero-copy">
        <Eyebrow light>Human judgment for consequential decisions</Eyebrow>
        <h1><span>Your better version</span><br />is your NextSelf.</h1>
        <p>Experienced coaching and startup advisory for capable people<br className="desktop-only" /> who want structure, candid challenge, and accountable progress.</p>
        <div className="hero-actions"><Button href="#paths" tone="cream">Find your path</Button><Button href={BOOKING_URL} tone="amber" arrow dataTrack="honeybook_opened" context="homepage_hero">Book a free call</Button></div>
      </div>
      <div className="hero-deck" aria-hidden="true">{heroCards.map((card, index) => <div className="decision-card" key={card} style={{ "--card-index": index } as React.CSSProperties}><span>{String(index + 1).padStart(2, "0")}</span><strong>{card}</strong><small>Clarity → action</small></div>)}</div>
      <div className="hero-note"><span>Referral-led</span><b>High-touch</b><span>Intentionally small</span></div>
    </section>
    <ProofTicker />

    <section id="paths" className="paths-section section-shell">
      <div className="section-heading centered" data-reveal><Eyebrow>Choose your path</Eyebrow><h2>Three kinds of work.<br /><span>One experienced thinking partner.</span></h2><p>Start with the context that brings you here. Every engagement is personal, candid, and built around the decision in front of you.</p></div>
      <div className="audience-grid">{audiences.map((audience, index) => <a href={audience.href} className="audience-card" key={audience.href} data-reveal data-spotlight data-track="audience_selected" data-context={audience.title} style={{ "--delay": `${index * 45}ms` } as React.CSSProperties}><div><span>{audience.number}</span><b>{audience.accent}</b></div><p>{audience.eyebrow}</p><h3>{audience.title}</h3><small>{audience.copy}</small><i aria-hidden="true">↗</i></a>)}</div>
    </section>

    <section className="why-section section-shell">
      <div className="section-heading split" data-reveal><div><Eyebrow>Why NextSelf</Eyebrow><h2>You do not need more information.<br />You need a better <span>feedback loop.</span></h2></div><p>AI can offer answers. A trusted human can understand context, notice hesitation, test assumptions, adapt the frame, and stay with the work long enough to see what changes.</p></div>
      <div className="why-cards"><article className="why-lead" data-reveal data-spotlight><span>Human + context</span><strong>Judgment<br />over noise.</strong><p>A partnership, not a service. A journey, not a quick fix.</p></article>{[["Personalized", "No generic program. The framework bends around your life or business."], ["Candid", "Comfortable validation is easy. Useful challenge is more valuable."], ["Accountable", "Decisions become actions, with a rhythm for learning and adjustment."]].map(([title, copy], index) => <article data-reveal key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </section>

    <section className="proof-section section-shell">
      <div className="proof-intro" data-reveal><Eyebrow>Perspective earned over time</Eyebrow><h2>Broad experience.<br />Personal attention.</h2><p>NextSelf is a boutique practice built around one senior thinking partner—not a funnel into a junior delivery team.</p><Button href="/about" tone="outline" arrow>About Indrasanan</Button></div>
      <div className="proof-grid"><article className="proof-photo" data-reveal><img src="/images/indrasanan-krishnan.jpg" alt="Indrasanan Krishnan" width="978" height="803" loading="lazy" /><div><strong>Indrasanan Krishnan</strong><span>Founder · coach · advisor</span></div></article><article className="stat-card amber" data-reveal><strong><CountUp end={30} suffix="+" /></strong><p>Years of professional and leadership experience</p></article><article className="stat-card navy" data-reveal data-spotlight><strong><CountUp end={4} /></strong><p>Continents of cross-cultural work</p></article><article className="stat-card cream" data-reveal><strong><CountUp end={50} suffix="+" /></strong><p>Enterprise programs across 45+ organizations</p></article><article className="stat-card light" data-reveal><strong><CountUp end={20} suffix="+" /></strong><p>Professionals coached over two decades</p></article></div>
    </section>

    <CinematicReel />

    <section className="process-section section-shell">
      <div className="section-heading centered" data-reveal><Eyebrow>How it works</Eyebrow><h2>Fit first. Then focused work.</h2><p>The website does not ask you to buy a life-changing promise in one click. Every path begins with a real conversation.</p></div>
      <div className="process-grid">{[["01", "Share the context", "Choose a free 30-minute call and explain what is changing or stuck."], ["02", "Test the fit", "Clarify the outcome, working style, scope, and boundaries together."], ["03", "Shape the engagement", "Receive a clear plan, cadence, terms, and price before paid work begins."], ["04", "Build the loop", "Reflect, act, review signals, and adapt with honest accountability."]].map(([number, title, copy]) => <article data-reveal key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </section>

    <section className="principles-section">
      <div className="section-shell"><div className="section-heading centered on-dark" data-reveal><Eyebrow light>The NextSelf method</Eyebrow><h2>Four principles.<br /><span>One whole person.</span></h2></div><div className="principles-grid">{principles.map(([number, title, copy]) => <article data-reveal key={title}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div><div className="principles-action" data-reveal><Button href="/method" tone="amber" arrow>Explore the method</Button></div></div>
    </section>

    <section id="coaching-pricing" className="pricing-section home-pricing section-shell">
      <div className="section-heading centered pricing-heading" data-reveal><Eyebrow>Coaching plans</Eyebrow><h2><span>Start where you are.</span><br /><span>Build what comes next.</span></h2><p>Two live coaching rhythms, one honest roadmap, and a free fit conversation before any paid engagement begins.</p></div>
      <PricingGrid plans={coachingPlans} service="homepage_coaching_pricing" />
    </section>

    <section className="faq-section section-shell"><div className="section-heading centered" data-reveal><Eyebrow>Before we talk</Eyebrow><h2>Good questions deserve<br />straight answers.</h2></div><FaqList items={homeFaqs} /></section>
    <div className="section-shell"><CtaBlock context="homepage_final" /></div>
    <Footer />
  </main><ReferralNote /></MotionBoot>;
}
