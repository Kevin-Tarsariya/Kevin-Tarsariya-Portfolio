import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profileData } from "@/data/profile";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      "https://kevin-tarsariya-portfolio.vercel.app"
  ),
  title: "Kevin Tarsariya — Full Stack & MERN Stack Developer Portfolio",
  description:
    "Official portfolio of Kevin Tarsariya, a Full Stack, MERN Stack, React, and Frontend Developer from Pune, Maharashtra, India.",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "zCtq9ol1j653hEVtR_KN8NTPRYfrlya1T7PFN8FZ9gw",
  },
  keywords: [
    "kevin tarsariya",
    "kevin",
    "Kevin Tarsariya",
    "Kevin Tarsariya portfolio",
    "Kevin Tarsariya Pune",
    "MERN Stack Developer",
    "React Developer",
    "Frontend Developer",
    "Pune Web Developer",
    "Gujarat Web Developer",
    "web development portfolio",
    "Full Stack Developer",
    "MIT-ADT",
    "MCA (C.C)",
  ],
  authors: [{ name: profileData.name }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title: "Kevin Tarsariya — MERN Stack & Frontend Developer Portfolio",
    description:
      "Kevin Tarsariya — MERN Stack Developer, React Developer, and Frontend Developer based in Pune, Maharashtra, India.",
    url:
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://kevin-tarsariya-portfolio.vercel.app",
    siteName: "Kevin Tarsariya Portfolio",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kevin Tarsariya — Web Development Portfolio",
    description: profileData.tagline,
  },
};

export const viewport: Viewport = {
  themeColor: "#101010",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Kevin Tarsariya",
    url:
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://kevin-tarsariya-portfolio.vercel.app",
    jobTitle: "Full Stack & MERN Stack Developer",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "MIT-ADT University",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    sameAs: [
      "https://github.com/Kevin-Tarsariya",
      "https://www.linkedin.com/in/kevin-tarsariya/",
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Kevin Tarsariya Portfolio",
    url:
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://kevin-tarsariya-portfolio.vercel.app",
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#101010] text-[#F5F5F5] antialiased selection:bg-[#FF6B24]/30">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
