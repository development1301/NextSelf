import type { Metadata } from "next";
import { Button, ContactForm, Eyebrow, PageFrame } from "../components";

export const metadata: Metadata = { title: "Contact NextSelf", description: "Contact NextSelf Advisory | Coaching or book a free 30-minute discovery call.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return <PageFrame><main id="main-content"><section className="contact-layout section-shell"><div className="contact-copy" data-reveal><Eyebrow>Contact</Eyebrow><h1>Start with<br />the real context.</h1><p>For coaching, advisory, or an early-career session, the fastest next step is a free discovery call. For everything else, send a note.</p><div className="contact-details"><div><span>Email</span><a href="mailto:hello@nextselfcoach.com">hello@nextselfcoach.com</a></div><div><span>Location</span><p>Morrisville, NC · serving Raleigh-Durham and remote clients worldwide.</p></div><div><span>Sessions</span><p>Primarily remote through Google Meet. Local arrangements may be discussed in advance.</p></div></div><Button href="/book" tone="amber" arrow>Book a free call</Button></div><div className="contact-form-wrap" data-reveal><ContactForm /></div></section></main></PageFrame>;
}
