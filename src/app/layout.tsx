import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { cn } from "@/lib/utils";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";

import type { Viewport } from "next";
import { ThemeColorSync } from "@/components/ThemeColorSync";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfcfc" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f0f" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://yakan.dev"),
  title: {
    default: "Burak Yakan – Software Developer",
    template: "%s – Burak Yakan",
  },
  description:
    "Computer Engineering student at Yaşar University, building clean and fast web applications with React, Next.js, and TypeScript.",
  keywords: [
    "Burak Yakan",
    "Frontend Developer",
    "Fullstack Developer",
    "Student",
    "Computer Engineering Student",
    "Computer Engineer",
    "Software Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Portfolio",
  ],
  authors: [{ name: "Burak Yakan", url: "https://yakan.dev" }],
  creator: "Burak Yakan",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yakan.dev",
    siteName: "Burak Yakan",
    title: "Burak Yakan – Software Developer",
    description:
      "Computer Engineering student at Yaşar University, building clean and fast web applications with React, Next.js, and TypeScript.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Burak Yakan – Software Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Burak Yakan – Software Developer",
    description:
      "Computer Engineering student at Yaşar University, building clean and fast web applications with React, Next.js, and TypeScript.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://yakan.dev/#person",
      name: "Burak Yakan",
      url: "https://yakan.dev",
      image: "https://yakan.dev/avatar.jpg",
      jobTitle: "Computer Engineering Student",
      description:
        "Computer Engineering student at Yaşar University, building clean and fast web applications with React, Next.js, and TypeScript.",
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "Yaşar University",
        url: "https://www.yasar.edu.tr",
      },
      sameAs: [
        "https://github.com/burakyakan",
        "https://www.linkedin.com/in/burakyakan",
        "https://yakan.medium.com/",
        "https://dev.to/yakan",
      ],
      knowsAbout: [
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "Tailwind CSS",
        "shadcn/ui",
        "Java",
        "C",
        "HTML",
        "CSS",
        "Git",
        "GitHub",
        "Frontend Development",
        "Web Development",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://yakan.dev/#website",
      name: "Burak Yakan",
      url: "https://yakan.dev",
      description:
        "Personal developer portfolio showcasing software projects, technical skills, and experience.",
      author: { "@id": "https://yakan.dev/#person" },
      inLanguage: "en-US",
    },
    {
      "@type": "WebApplication",
      "@id": "https://kanban.yakan.dev/#app",
      name: "Kanban Board",
      url: "https://kanban.yakan.dev",
      description:
        "Drag-and-drop task board with persistent local storage.",
      applicationCategory: "ProductivityApplication",
      operatingSystem: "Web",
      author: { "@id": "https://yakan.dev/#person" },
    },
    {
      "@type": "WebApplication",
      "@id": "https://biraziburada.yakan.dev/#app",
      name: "Biraziburada E-Commerce Storefront",
      url: "https://biraziburada.yakan.dev",
      description:
        "Interactive storefront featuring category filtering, multi-attribute filtering, global search, and dynamic product pages.",
      applicationCategory: "ShoppingApplication",
      operatingSystem: "Web",
      author: { "@id": "https://yakan.dev/#person" },
    },
    {
      "@type": "WebApplication",
      "@id": "https://weather.yakan.dev/#app",
      name: "Weather Forecast App",
      url: "https://weather.yakan.dev",
      description:
        "City-search weather dashboard displaying current weather conditions powered by Open-Meteo API.",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
      author: { "@id": "https://yakan.dev/#person" },
    },
    {
      "@type": "WebApplication",
      "@id": "https://currency.yakan.dev/#app",
      name: "Currency Converter",
      url: "https://currency.yakan.dev",
      description:
        "Multi-language real-time currency conversion web app integrated with the Frankfurter exchange rate API.",
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      author: { "@id": "https://yakan.dev/#person" },
    },
    {
      "@type": "WebApplication",
      "@id": "https://typingtest.yakan.dev/#app",
      name: "Typing Speed Test",
      url: "https://typingtest.yakan.dev",
      description:
        "Interactive typing speed app that calculates live WPM and accuracy results upon test completion.",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      author: { "@id": "https://yakan.dev/#person" },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://yakan.dev/#citylink",
      name: "CityLink Transit System",
      description:
        "Desktop public transportation management app with separate passenger and admin interfaces and file-based persistence.",
      applicationCategory: "TravelApplication",
      operatingSystem: "Windows, macOS, Linux",
      author: { "@id": "https://yakan.dev/#person" },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://github.com/burakyakan/yakan.dev#source",
      name: "yakan.dev Portfolio Source Code",
      codeRepository: "https://github.com/burakyakan/yakan.dev",
      programmingLanguage: ["Next.js", "TypeScript", "Tailwind CSS"],
      about: { "@id": "https://yakan.dev/#website" },
      author: { "@id": "https://yakan.dev/#person" },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://github.com/burakyakan/kanban-board#source",
      name: "Kanban Board Source Code",
      codeRepository: "https://github.com/burakyakan/kanban-board",
      programmingLanguage: ["Next.js", "TypeScript", "Tailwind CSS"],
      author: { "@id": "https://yakan.dev/#person" },
      targetProduct: { "@id": "https://kanban.yakan.dev/#app" },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://github.com/burakyakan/biraziburada#source",
      name: "Biraziburada Source Code",
      codeRepository: "https://github.com/burakyakan/biraziburada",
      programmingLanguage: ["React", "JavaScript", "CSS"],
      author: { "@id": "https://yakan.dev/#person" },
      targetProduct: { "@id": "https://biraziburada.yakan.dev/#app" },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://github.com/burakyakan/typing-test#source",
      name: "Typing Speed Test Source Code",
      codeRepository: "https://github.com/burakyakan/typing-test",
      programmingLanguage: ["JavaScript", "HTML", "CSS"],
      author: { "@id": "https://yakan.dev/#person" },
      targetProduct: { "@id": "https://typingtest.yakan.dev/#app" },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://github.com/burakyakan/currency-converter#source",
      name: "Currency Converter Source Code",
      codeRepository: "https://github.com/burakyakan/currency-converter",
      programmingLanguage: ["JavaScript", "HTML", "CSS"],
      author: { "@id": "https://yakan.dev/#person" },
      targetProduct: { "@id": "https://currency.yakan.dev/#app" },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://github.com/burakyakan/weather-app#source",
      name: "Weather Forecast App Source Code",
      codeRepository: "https://github.com/burakyakan/weather-app",
      programmingLanguage: ["JavaScript", "HTML", "CSS"],
      author: { "@id": "https://yakan.dev/#person" },
      targetProduct: { "@id": "https://weather.yakan.dev/#app" },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://github.com/burakyakan/citylink#source",
      name: "CityLink Transit System Source Code",
      codeRepository: "https://github.com/burakyakan/citylink",
      programmingLanguage: ["Java"],
      author: { "@id": "https://yakan.dev/#person" },
      targetProduct: { "@id": "https://yakan.dev/#citylink" },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("h-full", "antialiased", "font-sans", inter.variable, geistMono.variable)}
    >
      <body className="min-h-full flex flex-col selection:bg-[#65522d]/35 selection:text-foreground dark:selection:bg-[#65522d]/70">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ThemeColorSync />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>

        <Analytics />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}