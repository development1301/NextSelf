import type { Metadata } from "next";
import { BOOKING_URL, Button, Eyebrow, PageFrame } from "../components";

export const metadata: Metadata = { title: "Book a Free Discovery Call | NextSelf", description: "Choose a free 30-minute conversation to explore fit with NextSelf coaching or startup advisory.", alternates: { canonical: "/book" } };

export default function BookPage() {
  return <PageFrame note={false}><main id="main-content">
    <section className="book-layout section-shell"><div className="book-copy" data-reveal><Eyebrow>Free 30-minute discovery call</Eyebrow><h1>A conversation<br />before a commitment.</h1><p>This is a fit conversation—not a paid session, sales ambush, or promise of a result. Bring the real context and leave knowing whether the next step makes sense.</p><Button href={BOOKING_URL} tone="amber" arrow dataTrack="honeybook_opened" context="book_page">Open the NextSelf calendar</Button><small>Scheduling opens securely in HoneyBook in a new tab.</small></div><div className="book-steps">{[["01", "Before", "Choose the path closest to your situation and share a few lines of context."], ["02", "During", "Clarify the decision, desired outcome, fit, working style, and relevant boundaries."], ["03", "After", "If the fit is mutual, receive the right plan, package, block, or project scope in writing."]].map(([number, title, copy]) => <article key={number} data-reveal><span>{number}</span><div><h2>{title}</h2><p>{copy}</p></div></article>)}</div></section>
    <section className="book-note section-shell" data-reveal><strong>No paid session is booked by the button above.</strong><p>Every primary call to action on this site accurately leads to the same free discovery conversation. Paid work begins only after the service, price, timing, and terms are confirmed.</p></section>
  </main></PageFrame>;
}
