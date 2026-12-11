import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "arslanmansoori.netlify.app";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.includes("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);
  const title = "Arslan Ali Mansoori | AI Engineer & Full-Stack Developer";
  const description =
    "Arslan Ali Mansoori is an AI Engineer & Full-Stack Developer at Shippoz, Indore. Co-developer of Lookmefy and Skillomate, builder of Bayora, SERA, DeepGuard and AeroInspect, and 1st place winner at IIT Indore × IBM Qiskit Fall Fest 2026.";
  const image = new URL("/og.png", metadataBase).toString();

  return {
    metadataBase,
    title,
    description,
    keywords: [
      "Arslan Ali Mansoori",
      "AI Engineer",
      "Full-Stack Developer",
      "RAG",
      "Lookmefy",
      "Skillomate",
      "Bayora",
      "SERA",
      "DeepGuard",
      "AeroInspect",
      "Machine Learning",
      "FastAPI",
      "React.js",
      "Node.js",
      "Indore Developer",
    ],
    authors: [{ name: "Arslan Ali Mansoori", url: "https://arslanmansoori.netlify.app/" }],
    creator: "Arslan Ali Mansoori",
    alternates: {
      canonical: "https://arslanmansoori.netlify.app/",
    },
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
      apple: "/favicon.svg",
    },
    openGraph: {
      title,
      description,
      url: "https://arslanmansoori.netlify.app/",
      siteName: "Arslan Ali Mansoori Portfolio",
      type: "website",
      locale: "en_US",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: "Arslan Ali Mansoori - AI Engineer & Full-Stack Developer",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      creator: "@Arslan93",
    },
  };
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Arslan Ali Mansoori",
  jobTitle: "AI Engineer & Full-Stack Developer",
  url: "https://arslanmansoori.netlify.app/",
  email: "arslanmansoori93@gmail.com",
  telephone: "+919131045507",
  sameAs: [
    "https://github.com/Arslan93",
    "https://linkedin.com/in/arslan-ali-mansoori-bb6237331",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Sushila Devi Bansal College of Engineering",
  },
  knowsAbout: [
    "Artificial Intelligence",
    "Full-Stack Development",
    "Python",
    "FastAPI",
    "React.js",
    "Node.js",
    "MongoDB",
    "Retrieval-Augmented Generation",
    "Computer Vision",
  ],
  worksFor: {
    "@type": "Organization",
    name: "Shippoz",
  },
  award: ["1st Place, IIT Indore × IBM Qiskit Fall Fest 2026"],
};

// Runs before paint. When motion is allowed it enables scroll reveals and,
// on the first visit of a session, queues the intro (html.intro-pending).
const bootScript = `(function(){var d=document.documentElement;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("motion");try{if(!sessionStorage.getItem("introSeen"))d.classList.add("intro-pending")}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <meta name="theme-color" content="#040506" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Root app-router layout: fonts load on every page. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=Inter:wght@400..700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
