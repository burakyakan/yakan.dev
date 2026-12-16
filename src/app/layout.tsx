import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yakan.dev"),
  title: {
    default: "Burak Yakan — Software & Frontend Developer",
    template: "%s | Burak Yakan",
  },
  description:
    "Computer Engineering student at Yaşar University building clean and fast web applications with React, Next.js, and TypeScript.",
  keywords: [
    "Burak Yakan",
    "Frontend Developer",
    "Software Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Portfolio",
  ],
  authors: [{ name: "Burak Yakan", url: "https://yakan.dev" }],
  creator: "Burak Yakan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yakan.dev",
    siteName: "Burak Yakan",
    title: "Burak Yakan — Software & Frontend Developer",
    description:
      "Computer Engineering student at Yaşar University building clean and fast web applications with React, Next.js, and TypeScript.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Burak Yakan — Software & Frontend Developer",
    description:
      "Computer Engineering student at Yaşar University building clean and fast web applications with React, Next.js, and TypeScript.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", inter.variable)}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
