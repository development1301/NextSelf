import type { Metadata } from "next";
import { Button, CtaBlock, DepthScene, Eyebrow, FaqList, FounderPanel, PageFrame, PricingGrid } from "../components";
import { advisoryTopics, coachingPlans, startupFaqs } from "../site-data";

export const metadata: Metadata = { title: "Startup Advisory | NextSelf", description: "Candid startup advisory across product, technology, go-to-market, pricing, delivery, and founder leadership.", alternates: { canonical: "/startup-advisory" } };

export default function StartupAdvisoryPage() {
  return <PageFrame><main id="main-content">
    <section className="service-hero startup-hero"><DepthScene /><div className="service-hero-copy" data-reveal><Eyebrow light>NextSelf Advisory</Eyebrow><h1>Sharp thinking<br /><span>when it matters most.</span></h1><p>External perspective for founders making consequential choices across product, technology, commercial strategy, delivery, and leadership.</p><div className="hero-actions"><Button href="#advisory-scope" tone="cream">Explore the scope</Button><Button href="/book" tone="amber" arrow>Book a free call</Button></div></div><div className="advisory-board" aria-hidden="true"><div><small>Signal</small><strong>PMF</strong><span>Value · ICP · Evidence</span></div><div><small>Decision</small><strong>Build?</strong><span>Cost · Speed · Control</span></div><div><small>Motion</small><strong>GTM</strong><span>Position · Reach · Learn</span></div></div></section>

    <section id="advisory-scope" className="topics-section section-shell"><div className="section-heading split" data-reveal><div><Eyebrow>Where we can work</Eyebrow><h2>Bring the problem.<br /><span>Leave with a clearer decision.</span></h2></div><p>The strongest fit is usually pre-seed through Series A. Later-stage teams are welcome when the challenge is specific, the context can be shared, and direct outside judgment will genuinely help.</p></div><div className="topic-grid">{advisoryTopics.map((topic, index) => <article key={topic} data-reveal data-spotlight><span>{String(index + 1).padStart(2, "0")}</span><h3>{topic}</h3><i aria-hidden="true">↗</i></article>)}</div></section>

    <section className="candid-section"><div className="section-shell"><div data-reveal><Eyebrow light>The working style</Eyebrow><h2>Candid,<br />not comfortable.</h2></div><blockquote data-reveal>“You are not paying for agreement. You are creating room for an experienced outsider to test the assumptions that insiders can no longer see.”</blockquote></div></section>

    <section id="startup-pricing" className="pricing-section section-shell"><div className="section-heading centered pricing-heading" data-reveal><Eyebrow>Coaching plans</Eyebrow><h2><span>Start where you are.</span><br /><span>Build what comes next.</span></h2><p>Choose from the same published NextSelf coaching plans shown across the website.</p></div><PricingGrid plans={coachingPlans} service="startup_advisory" /></section>
    <div className="section-shell"><FounderPanel compact /></div>
    <section className="faq-section section-shell"><div className="section-heading centered" data-reveal><Eyebrow>Advisory FAQ</Eyebrow><h2>Know the model<br />before the meeting.</h2></div><FaqList items={startupFaqs} /></section>
    <div className="section-shell"><CtaBlock title="A clear problem is a strong place to begin." copy="Use the discovery call to frame the decision, share the relevant context, and decide whether the published NextSelf plan and working style are a fit." context="startup_advisory_final" /></div>
  </main></PageFrame>;
}
