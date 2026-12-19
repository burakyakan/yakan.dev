export interface TimelineItem {
  title: string;
  organization: string;
  url?: string;
  location?: string;
  date?: string;
  description?: string;
  current?: boolean;
}

export const experienceItems: TimelineItem[] = [
  {
    title: "Software Developer Intern",
    organization: "Univenn",
    url: "https://univenn.com",
    location: "İzmir, Türkiye",
    date: "Aug 2026 – Sep 2026",
    description:
      "Developed responsive frontend web applications using HTML, CSS, JavaScript, TypeScript, React, and Tailwind CSS, and deployed them via Vercel.",
  },
];

export const educationItems: TimelineItem[] = [
  {
    title: "BSc in Computer Engineering",
    organization: "Yaşar University",
    url: "https://www.yasar.edu.tr",
    location: "İzmir, Türkiye",
    date: "Sep 2024 – Jan 2029",
    current: true,
  },
  {
    title: "Erasmus+ Exchange – Applied Computer Science",
    organization: "Hogeschool West-Vlaanderen",
    url: "https://www.howest.be/en",
    location: "Bruges, Belgium",
    date: "Sep 2025 – Feb 2026",
  },
  {
    title: "Science High School",
    organization: "İzmir Özel Türk Fen Lisesi",
    url: "https://www.ozelturkkoleji.com/",
    location: "İzmir, Türkiye",
    date: "Sep 2020 – Jun 2024",
  },
];
