import type { Faq, Plan } from "./components";

export const audiences = [
  { number: "01", title: "Growth & transformation", eyebrow: "Mid-to-senior professionals", copy: "Career, leadership, identity, relationships, habits, and direction—worked on as one connected life.", href: "/growth-transformation", accent: "Career crossroads" },
  { number: "02", title: "Startup advisory", eyebrow: "Founders & early teams", copy: "Candid, experienced challenge across product, technology, go-to-market, pricing, delivery, and leadership.", href: "/startup-advisory", accent: "Sharp thinking" },
  { number: "03", title: "Early career", eyebrow: "Students & early professionals", copy: "Focused, affordable sessions for the decisions and workplace realities that shape the start of a career.", href: "/early-career", accent: "Start well" },
];

export const coachingPlans: Plan[] = [
  { name: "Discovery", price: "$199", cadence: "/ month", description: "For those just beginning to explore what coaching can unlock.", features: ["2 × 1:1 sessions per month (60 min each)", "Initial life & goals assessment", "Email support between sessions", "Access to NextSelf framework guide"], cta: "Get Started" },
  { name: "Growth", label: "Most Popular", price: "$349", cadence: "/ month", description: "For those committed to real, structured transformation across all four pillars.", features: ["4 × 1:1 sessions per month (60 min each)", "Full 4-pillar framework coaching", "Email support between sessions", "Weekly check-in messages", "Personalised action plan & tracking", "Priority scheduling", "Personalized portal access"], cta: "Get Started" },
  { name: "Transformation", status: "On Roadmap · Q3 2026", description: "Plan details will be announced closer to launch.", features: [], available: false, cta: "Coming Q3 2026" },
];

export const homeFaqs: Faq[] = [
  { question: "Is NextSelf only for people referred by someone?", answer: "NextSelf is referral-led and intentionally small, but the website does not pretend that a client-side access code creates real security. If the work sounds relevant, you can request a discovery conversation and assess fit directly." },
  { question: "What happens in the free 30-minute call?", answer: "You share the decision, transition, or challenge bringing you here. Indrasanan explains the relevant engagement, asks a few context-setting questions, and both sides decide whether there is a genuine fit. It is not a paid coaching session and there is no obligation to continue." },
  { question: "Is this therapy or crisis support?", answer: "No. NextSelf provides professional coaching and business advisory, not mental-health treatment, diagnosis, or emergency support. If you are in crisis or may be in danger, contact local emergency services or a qualified crisis resource immediately." },
  { question: "Are sessions remote?", answer: "Yes. Sessions are primarily held through Google Meet. In-person arrangements may occasionally be possible around Morrisville and the Raleigh-Durham area when agreed in advance." },
  { question: "Why work with a human thinking partner in an AI-rich world?", answer: "Information is abundant. Context, judgment, honest challenge, and a sustained feedback loop are not. NextSelf helps you interpret signals, surface assumptions, and turn insight into accountable action." },
];

export const coachingFaqs: Faq[] = [
  { question: "Who is growth and transformation coaching for?", answer: "It is designed for capable mid-to-senior professionals navigating meaningful responsibility, a career or leadership crossroads, cultural expectations, relationships, habits, identity, or a broader question about how they want to live and lead." },
  { question: "How is progress handled?", answer: "You begin with specific goals and context. Sessions use practical tools, reflection, agreed actions, and mutual accountability. The work adapts as new information appears; it is structured without becoming a generic program." },
  { question: "What is the difference between Discovery, Growth, and Transformation?", answer: "Discovery supports a focused area twice each month. Growth provides a weekly rhythm across the four pillars. Transformation is on the roadmap for Q3 2026; its final cadence, scope, and price will be published before launch." },
  { question: "Can you guarantee a result?", answer: "No responsible coach can guarantee a specific career, relationship, or life outcome. NextSelf commits to thoughtful preparation, candid challenge, structure, confidentiality within the agreed boundaries, and an active partnership. Your participation remains essential." },
  { question: "Can I cancel or reschedule?", answer: "The exact cancellation, rescheduling, expiration, and payment terms are provided in writing before an engagement begins. Ask about any constraint during discovery so there are no surprises." },
];

export const startupFaqs: Faq[] = [
  { question: "What stage of startup is the best fit?", answer: "Pre-seed through Series A is the strongest fit. Later-stage teams can still be a good match when the challenge is specific and the decision scope is clear." },
  { question: "What can we work on?", answer: "Common topics include product-market fit, ICP and positioning, roadmaps, build-versus-buy decisions, pricing, architecture, go-to-market, integrations, investor preparation, and proposal framing." },
  { question: "Do you take equity for advice?", answer: "The standard model is paid, explicit, and scoped. That avoids equity dilution, vague commitments, and relationship overhead. Any nonstandard arrangement would require a separate written agreement." },
];

export const earlyCareerFaqs: Faq[] = [
  { question: "Who counts as an Early Starter?", answer: "The offer is designed for students entering the workforce and professionals in roughly their first three to five years. More experienced people can enquire when one of the session topics is still directly relevant." },
  { question: "Are there six or eight session types?", answer: "There are eight. This rebuild corrects the conflicting count that appeared in the earlier site." },
  { question: "Do I need to prepare a presentation?", answer: "No. Choose the issue that matters most and bring your real questions. A short description when booking helps the conversation start in the right place." },
  { question: "Can a parent or employer attend?", answer: "The person receiving the coaching should be central to the conversation. Any sponsor involvement, confidentiality boundary, or shared session should be agreed clearly in advance." },
];

export const sessionTopics = [
  ["01", "Exam pressure", "Turn pressure into a workable plan without losing perspective."],
  ["02", "Professional brand", "Build a credible reputation before a title does the work for you."],
  ["03", "Work relationships", "Navigate managers, peers, feedback, conflict, and workplace dynamics."],
  ["04", "Growth & upskilling", "Choose what to learn—and what not to chase—based on direction."],
  ["05", "Staying relevant", "Read changing expectations and build durable professional value."],
  ["06", "Your silent arsenal", "Develop networks, mentors, references, reputation, and positioning."],
  ["07", "Portfolio careers", "Explore parallel income and skill pathways with practical trade-offs."],
  ["08", "Opportunity generation", "Create better options beyond conventional job-board applications."],
];

export const advisoryTopics = ["Product–market fit", "Product ideation & roadmaps", "Build-versus-buy strategy", "Pricing strategy", "Architecture & technology", "Go-to-market & outreach", "Partner integrations", "Pitch & investor preparation", "RFP / RFI framing"];
