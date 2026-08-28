import type { RemoteImage } from "./focus";

// Education — girl raising her hand in an indoor classroom
const eduRaisedHand =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJx1gCUV5tHrxFyZNN3_CnxG7MdF-LA3ObfPE0twbARQ&s=10";
// Education — children seated on floor mats with tablets at a community learning centre
const eduFloorMats =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfD8GNFv1oVd9BL1VlV531tvmB62JN0NhS3z-yVhpwBQ&s=10";
// Education — children outdoors joyfully holding new textbooks
const eduOutdoorBooks =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVDsaEfMShy4kNiH-fqgPquC_p5OnL-R0Eslsx8sKnQS8xHDCqknW3jIE&s=10";
// Education — secondary school girls in uniform carrying textbooks
const eduUniformGirls =
  "https://www.tbsnews.net/sites/default/files/styles/big_2/public/images/2021/11/15/textbook.jpeg";

// Flood — family in a boat navigating a flooded village, submerged houses
const floodBoatWide =
  "https://www.reuters.com/resizer/v2/TB7GE5FYLVMWDIWJVVCCU5BG5M.jpg?auth=6ff5bb781615aca91a34491df854d96b63b19fb597cae7c4aac66672959c82ce&width=640&quality=80";

// Emergency relief — aid worker handing a food packet to a family by their damaged home
const reliefHandoff =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRO9clOOTCO_ePuYcZyRuWj-hd3qEfgkGuXUWaqY8LyZNTFZVLeX_ag_Y&s=10";
// Emergency relief — relief team distributing supplies by boat to a flooded house
const reliefBoat =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNwFB_AyFBZ7GCnOUSgfmIrK9UqEGweQNn8d0NmIKHCREoYINAg3ty_y4&s=10";

// Youth — women showing block-printed textile craftwork from training
const youthCraft =
  "https://www.unicef.org/bangladesh/sites/unicef.org.bangladesh/files/styles/large/public/MPC-UNICEF-Hero.webp?itok=clluHhhs";
// Youth — young woman operating an industrial sewing machine after training
const youthSewing =
  "https://www.swisscontact.org/_Resources/Persistent/2/3/5/0/23501d0b8702b94df1bfd6479af09f95d6bfc4c1/AP_08909-3504x2335.jpg";

// Food — organised street food distribution from large cooking pots
const foodDistribution =
  "https://www.shutterstock.com/editorial/image-editorial/M3T1I117M4T6Q744NzQxOTE=/impoverished-children-low-income-people-receives-cooked-food-440nw-12410716f.jpg";
// Food — a child eating a bowl of food outdoors
const foodChildEating =
  "https://www.thedailystar.net/sites/default/files/styles/big_1/public/images/2025/07/27/op_2_star_file.jpg?h=56d53079";

export interface HeroSlide {
  image: RemoteImage;
  kicker: string;
  title: string;
  subtitle: string;
}

export const heroSlides: HeroSlide[] = [
  {
    image: {
      src: eduRaisedHand,
      alt: "A student raising her hand eagerly during class in a Bangladeshi classroom",
    },
    kicker: "Catalyst Global Foundation",
    title: "A helping hand for a better tomorrow",
    subtitle:
      "We ignite change through education, skills, food security, and rapid disaster response — one life at a time.",
  },
  {
    image: {
      src: foodDistribution,
      alt: "Volunteers ladling hot cooked food for a queue of people on the street",
    },
    kicker: "One Meal, One Hope",
    title: "Hunger cannot wait — neither do we",
    subtitle:
      "Every day our volunteers carry hot meals and ration kits to the people the system forgot.",
  },
  {
    image: {
      src: floodBoatWide,
      alt: "A family being boated to safety past submerged homes after monsoon flooding",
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
      src: eduFloorMats,
      alt: "Children seated together on mats, learning with tablets at a community learning centre",
    },
    category: "Education",
    title: "Hope Learning Centres",
    description:
      "Free after-school tutoring and remedial classes in four community centres led by local teachers.",
    href: "/focus/education",
  },
  {
    image: {
      src: youthSewing,
      alt: "A young woman operating an industrial sewing machine after vocational training",
    },
    category: "Livelihood",
    title: "Project Uddom",
    description:
      "Skill-matched toolkits — sewing machines, food carts, rickshaws — handed directly to trained youth.",
    href: "/focus/youth",
  },
  {
    image: {
      src: foodChildEating,
      alt: "A child eating a bowl of food provided through the program",
    },
    category: "Food Security",
    title: "One Meal, One Hope",
    description:
      "Daily cooked meals served at fixed city points and carried to those who cannot reach us.",
    href: "/focus/food",
  },
  {
    image: {
      src: reliefBoat,
      alt: "Relief volunteers delivering food packets by boat to a flooded home",
    },
    category: "Emergency",
    title: "Flood Response Fund",
    description:
      "Pre-stocked relief camps and boat supply lines that deploy within 72 hours of a flood alert.",
    href: "/focus/emergency-flood-relief",
  },
  {
    image: {
      src: eduUniformGirls,
      alt: "Secondary school girls in uniform carrying their textbooks",
    },
    category: "Sponsorship",
    title: "Be a Child's Friend",
    description:
      "Monthly sponsorship covering education, healthcare, and nutrition for one child — with regular updates.",
    href: "#",
  },
  {
    image: {
      src: reliefHandoff,
      alt: "A relief worker handing food aid to a family beside their damaged home",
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
      src: eduOutdoorBooks,
      alt: "Children joyfully holding their new textbooks outside school",
    },
    date: "12 Aug 2026",
    category: "Field Story",
    title: "Rina's first day back at school",
    excerpt:
      "After two years out of class, a uniform and a school bag were all it took. Rina now tops her class in mathematics.",
  },
  {
    image: {
      src: youthCraft,
      alt: "Young women showing textile craftwork completed during their training",
    },
    date: "28 Jul 2026",
    category: "Update",
    title: "Twelve graduates, twelve new businesses",
    excerpt:
      "Our latest youth cohort received their toolkits this month — from tailoring setups to a street-food cart in Mirpur.",
  },
  {
    image: {
      src: foodDistribution,
      alt: "Volunteers serving hot meals from large cooking pots during the monsoon response",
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
