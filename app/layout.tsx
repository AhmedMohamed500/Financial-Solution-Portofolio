import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Financial Solutions Studio — Intelligent Financial Systems",
  description: "Enterprise financial software, ERP, analytics and automation engineered for measurable business impact.",
  metadataBase: new URL("https://financialsolutions.studio"),
  openGraph: {
    title: "Financial Solutions Studio",
    description: "Building intelligent financial systems.",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Financial Solutions Studio — Building Intelligent Financial Systems" }],
  },
  twitter: { card: "summary_large_image", title: "Financial Solutions Studio", description: "Building intelligent financial systems.", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
