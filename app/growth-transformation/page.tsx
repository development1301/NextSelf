import type { Metadata } from "next";
import { Button, CtaBlock, DepthScene, Eyebrow, FaqList, FounderPanel, PageFrame, PricingGrid } from "../components";
import { coachingFaqs, coachingPlans } from "../site-data";

export const metadata: Metadata = { title: "Growth & Transformation Coaching | NextSelf", description: "Personalized coaching for mid-to-senior professionals navigating career, leadership, identity, relationships, habits, and life direction.", alternates: { canonical: "/growth-transformation" } };

const pillars = [
  ["01", "Rituals & rewires", "Build physical, mental, and cultural foundations through practical routines, habits, and reframing."],
  ["02", "Social & relationships", "Create authentic connection, clearer boundaries, and healthier relationships across work, family, and community."],
  ["03", "Career & growth", "Navigate workplace dynamics, leadership, advocacy, confidence, and intentional professional development."],
  ["04", "Navigating life", "Clarify values, weigh difficult choices, and design a life you are proud to keep living."],
];

export default function CoachingPage() {
  return <PageFrame><main id="main-content">
    <section className="service-hero coaching-hero"><DepthScene /><div className="service-hero-copy" data-reveal><Eyebrow light>Growth & transformation coaching</Eyebrow><h1>Four pillars.<br /><span>One whole life.</span></h1><p>For capable professionals who want to grow without separating career performance from the rest of who they are.</p><div className="hero-actions"><Button href="#coaching-pricing" tone="cream">See coaching plans</Button><Button href="/book" tone="amber" arrow>Book a free call</Button></div></div><div className="service-orbit" aria-hidden="true"><span>Career</span><span>Identity</span><span>Relationships</span><span>Rituals</span><b>N→</b></div></section>

    <section className="service-intro section-shell"><div className="section-heading split" data-reveal><div><Eyebrow>Who this is for</Eyebrow><h2>You are capable.<br />The next decision is still hard.</h2></div><p>Responsibility can make clarity harder, not easier. This work is designed for mid-to-senior professionals at a career or leadership crossroads—or anyone trying to align ambition, culture, identity, relationships, and long-term direction.</p></div><div className="fit-grid"><article className="fit-yes" data-reveal data-spotlight><span>A strong fit when you want</span><ul><li>Honest challenge, not automatic validation</li><li>Structure without a generic program</li><li>Practical action and sustained accountability</li><li>Whole-person work, not performance theater</li></ul></article><article className="fit-no" data-reveal><span>Not the right fit when you want</span><ul><li>A quick motivational boost</li><li>Direct instructions without active participation</li><li>Guaranteed or instant transformation</li><li>Therapy, diagnosis, or crisis support</li></ul></article></div></section>

    <section className="framework-section section-shell"><div className="section-heading centered" data-reveal><Eyebrow>The framework</Eyebrow><h2>Change one area.<br /><span>Feel it everywhere.</span></h2><p>The four pillars give the work enough structure to be useful—and enough flexibility to remain personal.</p></div><div className="framework-grid">{pillars.map(([number, title, copy]) => <article data-reveal key={title}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>

    <section id="coaching-pricing" className="pricing-section section-shell"><div className="section-heading centered pricing-heading" data-reveal><Eyebrow>Coaching plans</Eyebrow><h2><span>A cadence that matches</span><br /><span>the season you are in.</span></h2><p>Every paid engagement starts only after a free fit conversation and written terms.</p></div><PricingGrid plans={coachingPlans} service="growth_transformation" /></section>
    <div className="section-shell"><FounderPanel compact /></div>
    <section className="faq-section section-shell"><div className="section-heading centered" data-reveal><Eyebrow>Coaching FAQ</Eyebrow><h2>Clarity before commitment.</h2></div><FaqList items={coachingFaqs} /></section>
    <div className="section-shell"><CtaBlock title="You do not have to navigate the next chapter alone." context="growth_transformation_final" /></div>
  </main></PageFrame>;
}
