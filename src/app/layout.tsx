import type { Metadata } from "next";
import "./globals.css";

import { Inter, Space_Grotesk } from "next/font/google";
import {SiteHeader} from "@/components/layout/site-header";
import {SiteFooter} from "@/components/layout/site-footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});


export const metadata: Metadata = {
  title: "SahilDoesCode | Full-Stack Developer & Web Development Instructor",

  description:
    "Explore the portfolio of Sahil, a Full-Stack Developer and Web Development Instructor specializing in modern websites, frontend development, and web applications.",

  applicationName: "SahilDoesCode",

  keywords: [
    "SahilDoesCode",
    "Sahil developer",
    "Full-Stack Developer",
    "Frontend Developer",
    "Web Development",
    "Next.js Developer",
    "React Developer",
    "Website Development",
    "Web Development Instructor",
  ],

  authors: [{ name: "Sahil" }],
  creator: "SahilDoesCode",

  openGraph: {
    type: "website",
    url: "/",
    locale: "en_US",
    siteName: "SahilDoesCode",
    title:
      "SahilDoesCode | Full-Stack Developer & Web Development Instructor",
    description:
      "Discover modern web development projects, services, and professional work by Sahil.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "SahilDoesCode — Full-Stack Developer & Web Development Instructor",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "SahilDoesCode | Full-Stack Developer",
    description:
      "Modern web development, frontend engineering, and digital experiences.",
    images: ["/opengraph-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },

  metadataBase: new URL(
    process.env.SITE_URL || "http://localhost:3000"
  ),

  alternates: {
    canonical: "/",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${spaceGrotesk.variable}`}>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}