import type { Metadata } from "next";
import { Button, CtaBlock, DepthScene, Eyebrow, FaqList, PageFrame, PricingGrid } from "../components";
import { coachingPlans, earlyCareerFaqs, sessionTopics } from "../site-data";

export const metadata: Metadata = { title: "Early-Career Coaching | NextSelf", description: "Focused one-to-one sessions for students entering the workforce and professionals in their first years of work.", alternates: { canonical: "/early-career" } };

export default function EarlyCareerPage() {
  return <PageFrame><main id="main-content">
    <section className="service-hero early-hero"><DepthScene /><div className="service-hero-copy" data-reveal><Eyebrow light>Early Starters</Eyebrow><h1>The start matters.<br /><span>Make yours count.</span></h1><p>A senior thinking partner for the first decisions, relationships, and habits that quietly shape a career.</p><div className="hero-actions"><Button href="#session-types" tone="cream">See all eight sessions</Button><Button href="/book" tone="amber" arrow>Book a free call</Button></div></div><div className="career-path" aria-hidden="true"><span>Learn</span><i>→</i><span>Contribute</span><i>→</i><span>Build trust</span><i>→</i><b>Grow</b></div></section>

    <section className="service-intro section-shell"><div className="section-heading split" data-reveal><div><Eyebrow>Built for the beginning</Eyebrow><h2>Focused help.<br />Without a long program.</h2></div><p>For students entering the workforce and professionals in roughly their first three to five years. Choose one urgent topic, bring real questions, and leave with a clearer frame and specific actions.</p></div></section>

    <section id="session-types" className="sessions-section section-shell"><div className="section-heading centered" data-reveal><Eyebrow>Eight session types</Eyebrow><h2>Start with what matters now.</h2><p>No presentation required. Pick the conversation that would be most useful today.</p></div><div className="session-grid">{sessionTopics.map(([number, title, copy]) => <article key={number} data-reveal data-spotlight><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>

    <section id="early-career-pricing" className="pricing-section section-shell"><div className="section-heading centered pricing-heading" data-reveal><Eyebrow>Coaching plans</Eyebrow><h2><span>Start where you are.</span><br /><span>Build what comes next.</span></h2><p>Choose from the same published NextSelf coaching plans shown across the website.</p></div><PricingGrid plans={coachingPlans} service="early_career" /></section>
    <section className="process-section section-shell"><div className="section-heading centered" data-reveal><Eyebrow>The session flow</Eyebrow><h2>Come with questions.<br />Leave with direction.</h2></div><div className="process-grid">{[["01", "Choose", "Pick the topic that feels most urgent."], ["02", "Schedule", "Use the NextSelf calendar to find a time."], ["03", "Talk honestly", "Bring the real situation—not a polished presentation."], ["04", "Act", "Leave with specific takeaways and decide if another session would help."]].map(([number, title, copy]) => <article key={number} data-reveal><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
    <section className="faq-section section-shell"><div className="section-heading centered" data-reveal><Eyebrow>Early Starters FAQ</Eyebrow><h2>Eight topics.<br />Clear expectations.</h2></div><FaqList items={earlyCareerFaqs} /></section>
    <div className="section-shell"><CtaBlock title="A strong start is rarely an accident." copy="Use a free 30-minute call to identify the right published coaching plan and understand exactly what happens next." context="early_career_final" /></div>
  </main></PageFrame>;
}
