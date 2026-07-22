import type { Metadata } from "next";
import { Libre_Franklin } from "next/font/google";
import { headers, cookies } from "next/headers";
import "./globals.css";
import InviteCodeForm from "./invite-code-form";

const libre = Libre_Franklin({ variable: "--font-libre", subsets: ["latin"], display: "swap", weight: ["400", "600", "700", "900"] });

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3001";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);
  const title = "NextSelf — Advisory | Coaching";
  const description = "Experienced human judgment, structure, and accountability for professionals, startup founders, and early-career talent.";
  const image = new URL("/og.png", metadataBase).toString();
  return {
    metadataBase,
    title,
    description,
    applicationName: "NextSelf",
    alternates: { canonical: new URL("/", metadataBase) },
    icons: { icon: "/favicon.png", shortcut: "/favicon.png" },
    openGraph: { title, description, type: "website", siteName: "NextSelf", images: [{ url: image, width: 1200, height: 630, alt: "NextSelf — Your better version is your NextSelf" }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Indrasanan Krishnan",
  jobTitle: "Founder, coach, and startup advisor",
  worksFor: { "@type": "ProfessionalService", name: "NextSelf Advisory | Coaching" },
};

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "NextSelf Advisory | Coaching",
  email: "hello@nextselfcoach.com",
  areaServed: ["Raleigh-Durham", "Worldwide"],
  address: { "@type": "PostalAddress", addressLocality: "Morrisville", addressRegion: "NC", addressCountry: "US" },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get("invite_auth")?.value === "true";

  if (!isAuthenticated) {
    return (
      <html lang="en">
        <body className={libre.variable}>
          <InviteCodeForm />
        </body>
      </html>
    );
  }

  return <html lang="en"><body className={libre.variable}>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([personSchema, businessSchema]) }} /></body></html>;
}
