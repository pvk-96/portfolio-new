import type { Metadata } from "next";
import { Bebas_Neue, Cormorant_Garamond, JetBrains_Mono, DM_Sans } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";
import content from "@/data/cms.json";

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas-neue",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["300", "400", "500"],
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const siteUrl = content.meta.siteUrl;
const description = content.meta.description;
const ogImage = {
  url: "/og.jpg",
  width: 1392,
  height: 752,
  alt: "Praneeth Varma Kopperla — AI, Linux and cybersecurity portfolio",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Praneeth Varma Kopperla — AI, Linux & Security",
    template: "%s | Praneeth Varma Kopperla",
  },
  description,
  applicationName: content.hero.name,
  authors: [{ name: content.hero.name, url: siteUrl }],
  creator: content.hero.name,
  keywords: [
    "Praneeth Varma Kopperla",
    "Praneeth Varma",
    "portfolio",
    "Computer Science student",
    "machine learning",
    "artificial intelligence",
    "Linux system administration",
    "digital forensics",
    "cybersecurity",
    "Red Hat RHCSA",
    "Python developer",
    "MVGR College of Engineering",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: content.hero.name,
    title: "Praneeth Varma Kopperla — AI, Linux & Security",
    description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Praneeth Varma Kopperla — AI, Linux & Security",
    description,
    images: [ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: content.hero.name,
  url: siteUrl,
  image: `${siteUrl}${content.hero.photoUrl}`,
  email: `mailto:${content.contact.email}`,
  jobTitle: "Computer Science & Engineering Student",
  description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Vizianagaram",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Maharaj Vijayaram Gajapathi Raj College of Engineering",
  },
  sameAs: [content.contact.github, content.contact.linkedin],
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Generative AI",
    "Python",
    "Linux System Administration",
    "Digital Forensics",
    "Computer Networking",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${cormorant.variable} ${jetbrainsMono.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body">
        <MotionProvider>{children}</MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
