import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Devanshu | Founder of AiVox",
  description: "AI Automation, AI Agents, Websites and Growth Systems.",
  openGraph: {
    title: "Devanshu | Founder of AiVox",
    description: "AI Automation, AI Agents, Websites and Growth Systems.",
    type: "website",
    siteName: "Devanshu OS",
  },
  twitter: {
    card: "summary_large_image",
    title: "Devanshu | Founder of AiVox",
    description: "AI Automation, AI Agents, Websites and Growth Systems.",
  },
};

const gaId = process.env.NEXT_PUBLIC_GA_ID;
const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Devanshu",
      jobTitle: "Founder of AiVox",
      sameAs: ["https://instagram.com/devanshu_os"],
      knowsAbout: ["AI Automation", "AI Agents", "Websites", "Chatbots", "Business Growth Systems"],
    },
    {
      "@type": "Organization",
      name: "AiVox",
      founder: { "@type": "Person", name: "Devanshu" },
      description: "Premium AI agency building agents, automations, websites, and growth systems.",
    },
    {
      "@type": "WebSite",
      name: "Devanshu OS",
      description: "A futuristic 3D portfolio for Devanshu, founder of AiVox.",
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
        {gaId ? <Script id="ga-devanshu-os" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} /> : null}
        {gaId ? (
          <Script
            id="ga-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`,
            }}
          />
        ) : null}
        {clarityId ? (
          <Script
            id="clarity-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, 'clarity', 'script', '${clarityId}');`,
            }}
          />
        ) : null}
        <Script id="schema-devanshu-os" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </body>
    </html>
  );
}
