# 👨🏻‍💻 Personal Portfolio

A clean, minimalist, and responsive personal portfolio website built with Next.js, TypeScript, and Tailwind CSS. Designed to showcase my background, software engineering projects, blog posts, and contact details with seamless dark/light mode support, strong technical SEO, and privacy-friendly analytics.

🔗 **Live Site:** [yakan.dev](https://yakan.dev)

![Personal Portfolio Preview](./preview.png)

## ✨ Features

- **Minimalist & Responsive UI:** Clean layout with a sticky 3-column desktop header and a balanced two-row mobile navigation bar that adapts cleanly across viewports.
- **Dark & Light Mode:** Smooth theme toggling powered by `next-themes` with animated Sun/Moon icon transitions and zero layout shift on initial load.
- **Project Showcase & Blog:** Dedicated sections for featured software projects and blog posts, with quick navigation and direct links to live demos and source code.
- **One-Click CV Download:** Built-in `Download CV` button in the header for instant access to my up-to-date resume PDF.
- **Technical SEO & Social Previews:** Configured with Next.js Metadata API, canonical URLs, `robots` directives, Open Graph, Twitter cards, and multi-format favicons (`icon.svg` & `favicon.ico`).
- **Security Headers:** Configured strict HTTP security headers (including CSP) via `next.config.ts`.
- **Analytics:** Privacy-friendly, cookie-free visitor and page-view tracking powered by Vercel Analytics.

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Theme:** `next-themes`
- **Icons:** Lucide React
- **Deployment:** Vercel
- **Analytics:** Vercel Analytics

## 📁 Project Structure

```text
yakan.dev/
├── public/
│   ├── projects/                       # Project preview screenshots
│   │   ├── currency.png
│   │   ├── ecommerce.png
│   │   ├── kanban.png
│   │   ├── weather.png
│   │   └── yakan.dev.png
│   ├── avatar.jpg                      # Profile photo
│   ├── Burak_Yakan_CV_EN.pdf           # Downloadable CV file
│   ├── icon-192.png                    # PWA icon (192x192)
│   ├── icon-512.png                    # PWA icon (512x512)
│   └── og-image.png                    # Social media Open Graph preview image
├── src/
│   ├── app/
│   │   ├── blog/
│   │   │   └── page.tsx                # Blog page
│   │   ├── apple-icon.png              # Apple Touch Icon
│   │   ├── favicon.ico                 # Standard favicon for search engines & legacy browsers
│   │   ├── globals.css                 # Global styles & Tailwind configuration
│   │   ├── icon.svg                    # Vector favicon for modern browsers
│   │   ├── layout.tsx                  # Root layout, theme provider, and SEO metadata
│   │   ├── manifest.ts                 # Web app manifest configuration
│   │   ├── not-found.tsx               # Custom 404 page
│   │   ├── page.tsx                    # Home page
│   │   ├── robots.ts                   # Search engine crawler instructions
│   │   └── sitemap.ts                  # Dynamic XML sitemap
│   ├── components/
│   │   ├── sections/
│   │   │   ├── AboutSection.tsx        # Background, bio, and interests section
│   │   │   ├── AboutTimeline.tsx       # Experience and education section
│   │   │   ├── ContactSection.tsx      # Contact info section
│   │   │   ├── HeroSection.tsx         # Hero section
│   │   │   └── ProjectsSection.tsx     # Projects section
│   │   ├── ui/
│   │   │   ├── badge.tsx               # shadcn/ui badge component
│   │   │   ├── button.tsx              # shadcn/ui button component
│   │   │   └── card.tsx                # shadcn/ui card component
│   │   ├── CurrentYear.tsx             # Current dynamic year data for the footer
│   │   ├── flags.tsx                   # Country/language flag icons or components
│   │   ├── Footer.tsx                  # Site footer
│   │   ├── HashCleaner.tsx             # Cleans URL hashes on scroll/navigation
│   │   ├── Header.tsx                  # Responsive sticky navigation header
│   │   ├── icons.tsx                   # Custom SVG icons
│   │   ├── ThemeColorSync.tsx          # Dynamic PWA theme-color sync
│   │   ├── ThemeProvider.tsx           # next-themes provider wrapper
│   │   └── ThemeToggle.tsx             # Dark/light mode toggle button
│   ├── data/
│   │   ├── projects.ts                 # Projects data
│   │   ├── skills.ts                   # Skills data
│   │   └── timeline.ts                 # Education & experience timeline data
│   └── lib/
│       ├── scroll.ts                   # Smooth scrolling helper
│       └── utils.ts                    # Tailwind class merging & utility helpers
├── .gitignore
├── components.json                     # shadcn/ui configuration
├── eslint.config.mjs                   # ESLint configuration
├── LICENSE                             # MIT License
├── next.config.ts                      # Next.js configuration
├── package.json                        # Project dependencies and scripts
├── preview.png                         # A preview image of the site for GitHub
├── README.md                           # Project documentation
└── tsconfig.json                       # TypeScript configuration
```

## 🚀 Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/burakyakan/yakan.dev.git
   cd yakan.dev
   ```
2. **Install dependencies**

   ```bash
   npm install
   ```
3. **Run the development server**

   ```bash
   npm run dev
   ```

## 📄 License

[MIT License](./LICENSE), © 2026 Burak Yakan - [yakan.dev](https://yakan.dev)

## 🌐 Check Out My Other Projects

- **Kanban Board** *(React, TypeScript & Tailwind CSS)* · [GitHub](https://github.com/burakyakan/kanban-board) | [Live Site](https://kanban.yakan.dev/)
- **E-Commerce Storefront** *(React, CSS & JavaScript)* · [GitHub](https://github.com/burakyakan/ecommerce-storefront) | [Live Site](https://biraziburada.yakan.dev/)
- **Typing Test** *(HTML, CSS & JavaScript)* · [GitHub](https://github.com/burakyakan/typing-test) | [Live Site](https://typingtest.yakan.dev/)
- **Currency Converter** *(HTML, CSS & JavaScript)* · [GitHub](https://github.com/burakyakan/currency-converter) | [Live Site](https://currency.yakan.dev/)
- **Weather Forecast** *(HTML, CSS & JavaScript)* · [GitHub](https://github.com/burakyakan/weather-app) | [Live Site](https://weather.yakan.dev)

## 🤝 Let's Connect

**[yakan.dev](https://yakan.dev)** • **[GitHub](https://github.com/burakyakan)** • **[LinkedIn](https://linkedin.com/in/burakyakan)** • **[burak@yakan.dev](mailto:burak@yakan.dev)**
