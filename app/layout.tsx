import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import {
  businessDescription,
  businessName,
  businessPhoneDisplay,
  serviceAreas,
  siteUrl,
} from "./seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: businessName,
  title: {
    default: "Pressure Washing in Prosper & Frisco, TX | A Green Expectation",
    template: `%s | ${businessName}`,
  },
  description: businessDescription,
  keywords: [
    "pressure washing Prosper TX",
    "pressure washing Frisco TX",
    "exterior cleaning North Texas",
    "house washing Prosper",
    "driveway cleaning Frisco",
    "patio cleaning McKinney",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Pressure Washing in Prosper & Frisco, TX | A Green Expectation",
    description: businessDescription,
    url: "/",
    siteName: businessName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Pressure Washing in Prosper & Frisco, TX | A Green Expectation",
    description: businessDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "local business",
  other: {
    "geo.region": "US-TX",
    "geo.placename": serviceAreas.map((city) => `${city}, TX`).join("; "),
    "business:contact_data:phone_number": businessPhoneDisplay,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
