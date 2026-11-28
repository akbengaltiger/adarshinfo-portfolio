import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import LoaderProvider from "@/components/LoaderProvider";
import StructuredData from "@/components/StructuredData";
import SmoothScroll from "@/components/SmoothScroll";
import SkipToContent from "@/components/SkipToContent";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://www.adarshinfo.in";
const siteTitle = "DeskRakshak | Business IT Support, Networking & Cybersecurity";
const siteDescription =
  "DeskRakshak provides business IT support, desktop and laptop troubleshooting, network management, cybersecurity, data backup and IT AMC services in Thane, Mumbai and Navi Mumbai.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: siteTitle,
    template: "%s | DeskRakshak",
  },

  description: siteDescription,

  keywords: [
    "DeskRakshak",
    "business IT support",
    "IT support Thane",
    "IT support Mumbai",
    "IT support Navi Mumbai",
    "desktop support",
    "laptop repair and troubleshooting",
    "network management",
    "cybersecurity services",
    "IT AMC",
    "annual maintenance contract",
    "server management",
    "data backup solutions",
    "business IT services",
  ],

  authors: [
    {
      name: "DeskRakshak",
      url: siteUrl,
    },
  ],

  creator: "DeskRakshak",
  publisher: "DeskRakshak",
  applicationName: "DeskRakshak",
  category: "Business Services",

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },

  alternates: {
    canonical: siteUrl,
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "DeskRakshak",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "DeskRakshak - Your Business IT, Protected.",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-slate-950 text-white antialiased`}>
        <SkipToContent />
        <StructuredData />
        <SmoothScroll />
        <main id="main-content">
          <LoaderProvider>{children}</LoaderProvider>
        </main>
      </body>
    </html>
  );
}