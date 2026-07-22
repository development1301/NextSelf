import type { Metadata } from "next";
import { CtaBlock, Eyebrow, PageFrame } from "../components";

export const metadata: Metadata = { title: "The NextSelf Method", description: "A human, contextual method built on empathy, structure, discipline, and durable transformation.", alternates: { canonical: "/method" } };

const principles = [
  ["Empathy", "Understand before prescribing", "The first task is to see the person, organization, incentives, relationships, constraints, and signals as they actually are—not as a template expects them to be."],
  ["Structure", "Make complexity workable", "A useful framework gives language to the problem, separates signal from noise, reveals trade-offs, and creates a decision you can act on."],
  ["Discipline", "Keep promises to the work", "Insight changes little without action. A clear rhythm of preparation, experiments, review, and accountability turns a conversation into progress."],
  ["Transform", "Build change that holds", "The aim is not dependency on a coach or advisor. It is stronger judgment, clearer patterns, and a better way of navigating the next hard thing."],
];

export default function MethodPage() {
  return <PageFrame><main id="main-content">
    <section className="inner-hero center" data-reveal><Eyebrow>The NextSelf method</Eyebrow><h1>Human judgment.<br /><span>Made practical.</span></h1><p>A shared method across coaching and advisory: understand context deeply, structure the decision, build disciplined action, and learn your way into durable change.</p></section>
    <section className="method-grid section-shell">{principles.map(([title, subtitle, copy], index) => <article key={title} data-reveal><span>{String(index + 1).padStart(2, "0")}</span><div><h2>{title}</h2><strong>{subtitle}</strong><p>{copy}</p></div></article>)}</section>
    <section className="loop-section section-shell"><div data-reveal><Eyebrow>The progress loop</Eyebrow><h2>Notice.<br />Frame.<br />Act.<br /><span>Learn.</span></h2></div><div className="loop-visual" aria-label="Notice, frame, act, and learn repeat as a continuous progress loop"><span>Notice</span><i>→</i><span>Frame</span><i>→</i><span>Act</span><i>→</i><span>Learn</span><b>↻</b></div></section>
    <section className="method-boundaries section-shell"><article data-reveal><h3>What the method is</h3><p>Personalized, candid, context-aware, practical, and built around an active partnership.</p></article><article data-reveal><h3>What it is not</h3><p>Therapy, crisis care, motivational entertainment, a guaranteed-results formula, or a substitute for legal, financial, medical, or mental-health expertise.</p></article></section>
    <div className="section-shell"><CtaBlock title="A method matters when it helps you move." context="method_final" /></div>
  </main></PageFrame>;
}
