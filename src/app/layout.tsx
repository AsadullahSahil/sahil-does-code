import type { Metadata } from "next";
import "./globals.css";

import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: {
    default: "SahilDoesCode | Full-Stack Developer",
    template: "%s | SahilDoesCode",
  },
  description:
    "I'm Sahil, a full-stack developer and web development instructor building modern digital experiences for businesses.",
  metadataBase: new URL("https://sahildoescode.com"),
  openGraph: {
    title: "SahilDoesCode | Full-Stack Developer",
    description:
      "Modern websites and web applications built with thoughtful design and reliable engineering.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}