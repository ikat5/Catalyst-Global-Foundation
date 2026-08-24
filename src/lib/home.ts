import type { RemoteImage } from "./focus";

const unsplash = (id: string, w = 1600): string =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

export interface HeroSlide {
  image: RemoteImage;
  kicker: string;
  title: string;
  subtitle: string;
}

export const heroSlides: HeroSlide[] = [
  {
    image: {
      src: unsplash("photo-1509062522246-3755977927d7", 2000),
      alt: "Children raising hands in a classroom",
    },
    kicker: "Catalyst Global Foundation",
    title: "A helping hand for a better tomorrow",
    subtitle:
      "We ignite change through education, skills, food security, and rapid disaster response — one life at a time.",
  },
  {
    image: {
      src: unsplash("photo-1593113598332-cd288d649433", 2000),
      alt: "Volunteers packing relief food boxes",
    },
    kicker: "One Meal, One Hope",
    title: "Hunger cannot wait — neither do we",
    subtitle:
      "Every day our volunteers carry hot meals and ration kits to the people the system forgot.",
  },
  {
    image: {
      src: unsplash("photo-1547683905-f686c993aae5", 2000),
      alt: "Flooded river after monsoon rain",
    },
    kicker: "Emergency Flood Relief",
    title: "When the waters rise, we move first",
    subtitle:
      "Rescue, shelter, and the long road home — standing with flood-hit families at every step.",
  },
];

export interface FocusCardItem {
  icon: "education" | "youth" | "food" | "relief" | "shelter" | "zakat";
  title: string;
  description: string;
  href: string;
}

export const focusCards: FocusCardItem[] = [
  {
    icon: "education",
    title: "Education Program",
    description:
      "Uniforms, books, tuition, and Hope Learning Centres that keep underprivileged children in school.",
    href: "/focus/education",
  },
  {
    icon: "youth",
    title: "Youth Skill Development",
    description:
      "Future-ready training that turns unemployed young people into skilled earners and leaders.",
    href: "/focus/youth",
  },
  {
    icon: "food",
    title: "One Meal, One Hope",
    description:
      "Cooked food distribution, family ration kits, and daily nutrition for growing children.",
    href: "/focus/food",
  },
  {
    icon: "relief",
    title: "Emergency Flood Relief",
    description:
      "72-hour disaster response — relief camps, boat supply lines, and rebuilding support.",
    href: "/focus/emergency-flood-relief",
  },
  {
    icon: "shelter",
    title: "Shelter & Home",
    description:
      "A home-like facility where street children find shelter, care, and a path to a better life.",
    href: "#",
  },
  {
    icon: "zakat",
    title: "Zakat Fund",
    description:
      "Collecting and distributing Zakat transparently to support those who need it most.",
    href: "#",
  },
];

export interface ProjectItem {
  image: RemoteImage;
  category: string;
  title: string;
  description: string;
  href: string;
}

export const projects: ProjectItem[] = [
  {
    image: {
      src: unsplash("photo-1503676260728-1c00da094a0b", 1200),
      alt: "Student with a backpack at a chalkboard",
    },
    category: "Education",
    title: "Hope Learning Centres",
    description:
      "Free after-school tutoring and remedial classes in four community centres led by local teachers.",
    href: "/focus/education",
  },
  {
    image: {
      src: unsplash("photo-1521737711867-e3b97375f902", 1200),
      alt: "Young trainees collaborating",
    },
    category: "Livelihood",
    title: "Project Uddom",
    description:
      "Skill-matched toolkits — sewing machines, food carts, rickshaws — handed directly to trained youth.",
    href: "/focus/youth",
  },
  {
    image: {
      src: unsplash("photo-1488521787991-ed7bbaae773c", 1200),
      alt: "Hands offering food to a person in need",
    },
    category: "Food Security",
    title: "One Meal, One Hope",
    description:
      "Daily cooked meals served at fixed city points and carried to those who cannot reach us.",
    href: "/focus/food",
  },
  {
    image: {
      src: unsplash("photo-1428592953211-077101b2021b", 1200),
      alt: "Monsoon rain over a city street",
    },
    category: "Emergency",
    title: "Flood Response Fund",
    description:
      "Pre-stocked relief camps and boat supply lines that deploy within 72 hours of a flood alert.",
    href: "/focus/emergency-flood-relief",
  },
  {
    image: {
      src: unsplash("photo-1532629345422-7515f3d16bb6", 1200),
      alt: "Hands holding a small plant and coins",
    },
    category: "Sponsorship",
    title: "Be a Child's Friend",
    description:
      "Monthly sponsorship covering education, healthcare, and nutrition for one child — with regular updates.",
    href: "#",
  },
  {
    image: {
      src: unsplash("photo-1469571486292-0ba58a3f068b", 1200),
      alt: "Community members gathered at sunset",
    },
    category: "Community",
    title: "Safe Shelter Initiative",
    description:
      "A residential facility giving street children shelter, basic education, and a chance to start over.",
    href: "#",
  },
];

export interface StoryItem {
  image: RemoteImage;
  date: string;
  category: string;
  title: string;
  excerpt: string;
}

export const stories: StoryItem[] = [
  {
    image: {
      src: unsplash("photo-1427504494785-3a9ca7044f45", 1200),
      alt: "Teacher helping students in class",
    },
    date: "12 Aug 2026",
    category: "Field Story",
    title: "Rina's first day back at school",
    excerpt:
      "After two years out of class, a uniform and a school bag were all it took. Rina now tops her class in mathematics.",
  },
  {
    image: {
      src: unsplash("photo-1552664730-d307ca884978", 1200),
      alt: "Workshop participants around a table",
    },
    date: "28 Jul 2026",
    category: "Update",
    title: "Twelve graduates, twelve new businesses",
    excerpt:
      "Our latest youth cohort received their toolkits this month — from tailoring setups to a street-food cart in Mirpur.",
  },
  {
    image: {
      src: unsplash("photo-1593113598332-cd288d649433", 1200),
      alt: "Volunteers organising food parcels",
    },
    date: "15 Jul 2026",
    category: "Field Story",
    title: "10,000 meals through the monsoon",
    excerpt:
      "When July's rains flooded low-lying settlements, our kitchens ran around the clock. Here's how volunteers kept plates full.",
  },
];

export const impactStats = [
  { value: "5,000+", label: "Beneficiaries reached" },
  { value: "85+", label: "Active volunteers" },
  { value: "12+", label: "Running projects" },
  { value: "6", label: "Districts covered" },
] as const;
