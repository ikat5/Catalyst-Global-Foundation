export interface RemoteImage {
  src: string;
  alt: string;
}

export interface FocusStat {
  value: string;
  label: string;
}

export interface FocusHero {
  kicker: string;
  /** Headline renders as "<titleStart> <titleHighlight>" with the highlight in brand green. */
  titleStart: string;
  titleHighlight: string;
  description: string;
  image: RemoteImage;
  badge: FocusStat;
}

export interface FocusProgram {
  chip: string;
  title: string;
  body: string;
  image: RemoteImage;
}

export interface FocusSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
  image: RemoteImage;
}

export interface FocusPage {
  slug: string;
  label: string;
  title: string;
  hero: FocusHero;
  programsTitle: string;
  programs: FocusProgram[];
  sections: FocusSection[];
  statsTitle: string;
  stats: FocusStat[];
  cta: {
    title: string;
    body: string;
    button: string;
  };
}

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
// Education — students filling a large hall for a board examination
const eduExamHall =
  "https://ecdn.dhakatribune.net/contents/cache/images/640x359x1/uploads/dten/2015/11/MahmudOpu-2.jpg";

// Flood — aerial view of a flooded village, roads and homes submerged (view A)
const floodAerialA =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx-_aRMoZgfHyks-Vw4UgQ8EPRCA_JStHVqe-1UJ9_Bg&s=10";
// Flood — family wading through chest-deep floodwater carrying belongings
const floodWading =
  "https://www.reuters.com/resizer/v2/32OZC5IAGFONNOCPJCDNWAODFY.jpg?auth=73b31a3bc879bfbebb408a0656f108a349dcd7e9777e82cfc0609d912b753c6b&height=628&width=1200&quality=80&smart=true";
// Flood — aerial view of a flooded village, homes and fields submerged (view B)
const floodAerialB =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTR13DALlssrkaunjLMOW6uJVQw6NUAzgmd2PZ9WAEEKQ&s=10";

// Emergency relief — relief team distributing supplies by boat to a flooded house
const reliefBoat =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNwFB_AyFBZ7GCnOUSgfmIrK9UqEGweQNn8d0NmIKHCREoYINAg3ty_y4&s=10";
// Emergency relief — volunteers on a raft delivering water and food to a flooded home
const reliefRaftSupplies =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLrhuclePLYrtdHBHH3LTdeX_WfzCOgeM9dSeyMEsbLA&s=10";
// Emergency relief — volunteers carrying relief sacks along a muddy, flooded path
const reliefMuddyPath =
  "https://dgikh81ssvyrj.cloudfront.net/media/images/delivers-dry-food.2e16d0ba.format-jpeg.fill-400x300-c100.jpg";

// Youth — women showing block-printed textile craftwork from training
const youthCraft =
  "https://www.unicef.org/bangladesh/sites/unicef.org.bangladesh/files/styles/large/public/MPC-UNICEF-Hero.webp?itok=clluHhhs";
// Youth — trainees at computer workstations wearing headsets
const youthCallCentre =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8Op3zCkbi95i2x4YBy3WMLV4xI66oIyYUwZxjU6I6iAz-hWWbwy84VGM&s=10";
// Youth — young woman operating an industrial sewing machine after training
const youthSewing =
  "https://www.swisscontact.org/_Resources/Persistent/2/3/5/0/23501d0b8702b94df1bfd6479af09f95d6bfc4c1/AP_08909-3504x2335.jpg";

// Food — hands cupped together holding a share of grain
const foodGrainHands =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQbLF1gOMS7EWvQsHw1Jb19vQ09R0IaqPaeKMpgIwDpxTmqToB30sxh_c&s=10";
// Food — organised street food distribution from large cooking pots
const foodDistribution =
  "https://www.shutterstock.com/editorial/image-editorial/M3T1I117M4T6Q744NzQxOTE=/impoverished-children-low-income-people-receives-cooked-food-440nw-12410716f.jpg";
// Food — a crowd reaching out for food packets during an emergency distribution
const foodCrowdReaching =
  "https://thefe-bd.sgp1.cdn.digitaloceanspaces.com/uploads/1507816136.JPG";
// Food — a child eating a bowl of food outdoors
const foodChildEating =
  "https://www.thedailystar.net/sites/default/files/styles/big_1/public/images/2025/07/27/op_2_star_file.jpg?h=56d53079";
// Food — a volunteer scooping lentils into a family's ration bag
const foodLentilScoop =
  "https://static.bonikbarta.com/original_images/Poverty_TCB_Food_Staff_photographer.jpg";

export const focusPages: FocusPage[] = [
  {
    slug: "education",
    label: "Education",
    title: "Education Program",
    hero: {
      kicker: "Empowering Futures",
      titleStart: "Education for",
      titleHighlight: "Every Child",
      description:
        "We believe education is the most powerful weapon you can use to change the world. Our mission is to bridge the gap between poverty and potential.",
      image: {
        src: eduRaisedHand,
        alt: "A student raising her hand eagerly during class in a Bangladeshi classroom",
      },
      badge: { value: "100%", label: "Free Education" },
    },
    programsTitle: "Three schools, one promise",
    programs: [
      {
        chip: "Active",
        title: "Under the Sky School",
        body: "A safe, open-air learning space for street-connected children — free from rigid classrooms and fixed syllabuses. Learning begins with trust, conversation, and curiosity, focusing on basic literacy, life skills, and confidence.",
        image: {
          src: eduFloorMats,
          alt: "Children seated together on mats, learning with tablets at an informal learning space",
        },
      },
      {
        chip: "Expanding",
        title: "Permanent School",
        body: "A stable, supportive environment where underprivileged children receive formal education aligned with the national curriculum. Beyond textbooks, we build character, confidence, and leadership.",
        image: {
          src: eduExamHall,
          alt: "Students filling a large hall to sit their board examination",
        },
      },
      {
        chip: "Grant",
        title: "Residential School",
        body: "Street children need more than a classroom — they need stability. Our residential facility offers a secure, home-like environment with trained caregivers, strong safeguarding, and consistent adult guidance.",
        image: {
          src: eduUniformGirls,
          alt: "Secondary school girls in uniform carrying their textbooks",
        },
      },
    ],
    sections: [
      {
        title: "Everything a student needs to stay in school",
        paragraphs: [
          "A single missing school bag can be the difference between attending class and staying home. We provide complete student kits so no child ever feels out of place at school.",
        ],
        bullets: [
          "School uniforms stitched to fit, so every child belongs",
          "Notebooks, pens, and materials needed for every school day",
          "A sturdy school bag to carry books and a little more pride",
          "Tuition support so every child can stay in school and keep learning",
        ],
        image: {
          src: eduOutdoorBooks,
          alt: "Children joyfully holding their new textbooks outside school",
        },
      },
      {
        title: "More than lessons: nutrition and care",
        paragraphs: [
          "Hungry children cannot learn. Every child in our program receives regular, nourishing meals that support healthy growth, along with routine health check-ups and co-curricular activities that let childhood flourish.",
        ],
        image: {
          src: eduFloorMats,
          alt: "Children engaged and smiling together during a learning session",
        },
      },
    ],
    statsTitle: "What your support has built so far",
    stats: [
      { value: "300+", label: "Students supported" },
      { value: "3", label: "Schools running" },
      { value: "25", label: "Teachers & tutors" },
      { value: "100%", label: "School supplies covered" },
    ],
    cta: {
      title: "Give a child the classroom they deserve",
      body: "Your monthly gift keeps a child in school — covering tuition, uniforms, books, and daily meals. Be the reason they grow with dignity and opportunity.",
      button: "Sponsor a Student",
    },
  },
  {
    slug: "youth",
    label: "Youth",
    title: "Youth Skill Development",
    hero: {
      kicker: "Future Ready Training",
      titleStart: "Skills that Build",
      titleHighlight: "Livelihoods",
      description:
        "Millions of young people enter the job market with ambition but no marketable skills. We bridge that gap with hands-on, employer-aligned training — and stay until the first salary arrives.",
      image: {
        src: youthCraft,
        alt: "Women trainees showing textile craftwork completed during their training",
      },
      badge: { value: "70%", label: "Job Placement" },
    },
    programsTitle: "From potential to paycheck",
    programs: [
      {
        chip: "Active",
        title: "Technical Training",
        body: "Aptitude tests map each youth to the right trade — tailoring, electronics, IT, driving, and more — followed by months of hands-on practice with experienced trainers.",
        image: {
          src: youthSewing,
          alt: "A trainee operating an industrial sewing machine",
        },
      },
      {
        chip: "Expanding",
        title: "Soft Skills Lab",
        body: "Communication, customer service, and confidence — real-world customer interaction builds the responsibility employers actually hire for.",
        image: {
          src: youthCallCentre,
          alt: "Trainees at computer workstations building customer service skills",
        },
      },
      {
        chip: "Partnership",
        title: "Job Placement Cell",
        body: "A network of 30+ partner employers, interview preparation, and a full year of follow-up — or seed capital and a toolkit for those who choose self-employment.",
        image: {
          src: youthCraft,
          alt: "Graduates whose new skills helped them find steady work",
        },
      },
    ],
    sections: [
      {
        title: "Asset-based grants that build livelihoods",
        paragraphs: [
          "For youth who choose self-employment, a donor-funded, skill-matched toolkit — machinery, stock, or a vehicle — is purchased and handed over directly. A sewing machine, a street-food cart, or an auto-rickshaw becomes the engine of a family's income.",
          "Our field officers follow up for a full year to make sure each business takes root.",
        ],
        image: {
          src: youthSewing,
          alt: "A graduate using her donor-funded sewing machine to earn an income",
        },
      },
      {
        title: "Leaders, not just earners",
        paragraphs: [
          "Graduates join our Youth Leader network, mentoring the next batch of trainees and organising community drives — from tree planting to blood donation camps. Skills feed families; leadership transforms neighbourhoods.",
        ],
        image: {
          src: youthCallCentre,
          alt: "Young trainees working together at a shared workspace",
        },
      },
    ],
    statsTitle: "Momentum that keeps building",
    stats: [
      { value: "120+", label: "Youth trained" },
      { value: "8", label: "Trade skills taught" },
      { value: "70%", label: "Placed in work" },
      { value: "30+", label: "Partner employers" },
    ],
    cta: {
      title: "Fund a skill. Change a family's future.",
      body: "৳15,000 trains one young person end-to-end — from first class to first salary. Help us turn struggle into stability, one skill at a time.",
      button: "Support Youth Training",
    },
  },
  {
    slug: "food",
    label: "Food",
    title: "One Meal, One Hope",
    hero: {
      kicker: "Zero Hunger",
      titleStart: "No One Sleeps",
      titleHighlight: "Hungry",
      description:
        "For daily-wage earners, a day without work means a day without food. Our kitchens, ration kits, and volunteers stand in that gap — every single day of the year.",
      image: {
        src: foodGrainHands,
        alt: "Hands reaching together, sharing a handful of grain",
      },
      badge: { value: "45K+", label: "Meals Served" },
    },
    programsTitle: "How we fight hunger",
    programs: [
      {
        chip: "Daily",
        title: "Cooked Food Distribution",
        body: "Hot, freshly cooked meals prepared in our community kitchens, served at fixed city points, and carried by volunteers to street children and elderly people who cannot come to us.",
        image: {
          src: foodDistribution,
          alt: "Volunteers ladling hot cooked food for a queue of people on the street",
        },
      },
      {
        chip: "Active",
        title: "Dry Ration Kits",
        body: "Two-week family kits — rice, lentils, oil, salt, and essentials — delivered to the doorstep when a breadwinner falls ill or work disappears, keeping households stable through crisis.",
        image: {
          src: foodLentilScoop,
          alt: "A volunteer scooping lentils into a family's ration bag",
        },
      },
      {
        chip: "Expanding",
        title: "Child Nutrition Program",
        body: "Regular, nourishing meals for every child in our education program — because a full stomach is the first school supply, and often the reason a child comes to class at all.",
        image: {
          src: foodChildEating,
          alt: "A child eating a bowl of food provided through the nutrition program",
        },
      },
    ],
    sections: [
      {
        title: "From our kitchens to their hands",
        paragraphs: [
          "Each serving is planned by a nutritionist: rice, protein, and vegetables in portions that sustain a working adult or a growing child.",
          "Our volunteers move through the city every day, ensuring a warm meal finds everyone the system forgot.",
        ],
        image: {
          src: foodLentilScoop,
          alt: "Dry ration supplies being handed to a family in need",
        },
      },
      {
        title: "Hunger cannot wait — so neither do we",
        paragraphs: [
          "Food is the first need and the first dignity. Our response rules are simple:",
        ],
        bullets: [
          "Emergency same-day response for urgent hunger cases",
          "Priority for widows, the elderly, and families with young children",
          "Serving 365 days a year — including Eid, floods, and lockdowns",
        ],
        image: {
          src: foodCrowdReaching,
          alt: "A crowd reaching out for food packets during an emergency distribution",
        },
      },
    ],
    statsTitle: "Every plate counts",
    stats: [
      { value: "45,000+", label: "Meals served" },
      { value: "1,200+", label: "Families fed monthly" },
      { value: "6", label: "Districts covered" },
      { value: "365", label: "Days a year" },
    ],
    cta: {
      title: "Ensure no one sleeps hungry tonight",
      body: "৳250 serves five hot meals. Your contribution provides essential food to those in urgent need — today, not someday.",
      button: "Donate a Meal",
    },
  },
  {
    slug: "emergency-flood-relief",
    label: "Emergency Flood Relief",
    title: "Emergency Flood Relief",
    hero: {
      kicker: "Rapid Response",
      titleStart: "First In,",
      titleHighlight: "Last Out",
      description:
        "For families who lose their homes, crops, and livestock overnight, every flood is a private catastrophe. Our emergency teams deploy within 72 hours of a flood alert — and stay for the long road home.",
      image: {
        src: floodWading,
        alt: "A family wading through chest-deep floodwater carrying their belongings to safety",
      },
      badge: { value: "72h", label: "Response Time" },
    },
    programsTitle: "Relief in three phases",
    programs: [
      {
        chip: "Seasonal",
        title: "Disaster Relief Camps",
        body: "Temporary shelters deployed rapidly for displaced families — safe, dry spaces with clean water, sanitation, and on-site medical attention, stocked before the monsoon peaks.",
        image: {
          src: reliefRaftSupplies,
          alt: "Relief volunteers unloading water and food supplies at a flooded home",
        },
      },
      {
        chip: "Rapid",
        title: "Boat Supply Lines",
        body: "Boats loaded with dry food, drinking water, oral saline, and candles reach villages cut off by floodwater — prioritising children, expectant mothers, and the elderly.",
        image: {
          src: reliefBoat,
          alt: "Aid workers distributing supplies by boat to families cut off by floodwater",
        },
      },
      {
        chip: "Ongoing",
        title: "Rebuild Grants",
        body: "House-repair grants, replacement livestock, seeds for the next planting season, and cash support that lets families restart with dignity rather than debt.",
        image: {
          src: reliefMuddyPath,
          alt: "Volunteers carrying relief and rebuilding supplies along a flood-damaged path",
        },
      },
    ],
    sections: [
      {
        title: "Ready before the water rises",
        paragraphs: [
          "Relief that arrives late is charity for the survivors. Ours is engineered to arrive first:",
        ],
        bullets: [
          "72-hour deployment from flood alert to first delivery",
          "Pre-positioned stock in flood-prone districts",
          "Medical camps treating water-borne illness on site",
        ],
        image: {
          src: floodAerialA,
          alt: "Aerial view of a flooded village with roads and homes submerged",
        },
      },
      {
        title: "The long road home",
        paragraphs: [
          "Relief does not end when the flood does. We follow families through every phase — rescue and evacuation, emergency shelter and food, and finally rebuilding — helping people return home and restart their livelihoods.",
        ],
        image: {
          src: floodAerialB,
          alt: "Aerial view showing how floodwater has surrounded homes and fields",
        },
      },
    ],
    statsTitle: "Response at a glance",
    stats: [
      { value: "2,500+", label: "Families reached" },
      { value: "18", label: "Relief camps run" },
      { value: "40t", label: "Supplies delivered" },
      { value: "72h", label: "Average response time" },
    ],
    cta: {
      title: "Stand with families before the next flood",
      body: "Your gift stocks the boats, builds the shelters, and funds the journey home. Help us be ready the moment the waters rise.",
      button: "Support Flood Relief",
    },
  },
];

export const getFocusPage = (slug: string): FocusPage | undefined =>
  focusPages.find((page) => page.slug === slug);
