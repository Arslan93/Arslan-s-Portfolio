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
    "Portfolio of Arslan Ali Mansoori, AI Engineer & Full-Stack Developer. Featuring SERA Desktop AI, DeepGuard, AeroInspect AI, and practical full-stack AI engineering.";
  const image = new URL("/og.png", metadataBase).toString();

  return {
    metadataBase,
    title,
    description,
    keywords: [
      "Arslan Ali Mansoori",
      "AI Engineer",
      "Full-Stack Developer",
      "SERA AI",
      "DeepGuard",
      "AeroInspect AI",
      "Machine Learning",
      "FastAPI",
      "React 19",
      "Three.js",
      "WebGL",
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
    "WebGL",
    "Three.js",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#f7fbff" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
