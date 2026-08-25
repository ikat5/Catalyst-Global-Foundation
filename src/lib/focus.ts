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

const unsplash = (id: string, w = 1600): string =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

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
        src: unsplash("photo-1509062522246-3755977927d7"),
        alt: "Children raising their hands in a classroom",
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
          src: unsplash("photo-1427504494785-3a9ca7044f45", 1200),
          alt: "Teacher leading an open class of children",
        },
      },
      {
        chip: "Expanding",
        title: "Permanent School",
        body: "A stable, supportive environment where underprivileged children receive formal education aligned with the national curriculum. Beyond textbooks, we build character, confidence, and leadership.",
        image: {
          src: unsplash("photo-1503676260728-1c00da094a0b", 1200),
          alt: "Student with a backpack at a chalkboard",
        },
      },
      {
        chip: "Grant",
        title: "Residential School",
        body: "Street children need more than a classroom — they need stability. Our residential facility offers a secure, home-like environment with trained caregivers, strong safeguarding, and consistent adult guidance.",
        image: {
          src: unsplash("photo-1541802645635-11f2286a7482", 1200),
          alt: "Child studying at a desk with books",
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
          src: unsplash("photo-1456513080510-7bf3a84b82f8"),
          alt: "School desk with notebooks and supplies",
        },
      },
      {
        title: "More than lessons: nutrition and care",
        paragraphs: [
          "Hungry children cannot learn. Every child in our program receives regular, nourishing meals that support healthy growth, along with routine health check-ups and co-curricular activities that let childhood flourish.",
        ],
        image: {
          src: unsplash("photo-1594708767771-a7502209ff51"),
          alt: "Happy children playing together outdoors",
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
        src: unsplash("photo-1552664730-d307ca884978"),
        alt: "Young people collaborating around a table in a workshop",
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
          src: unsplash("photo-1522202176988-66273c2fd55f", 1200),
          alt: "Students learning together on laptops",
        },
      },
      {
        chip: "Expanding",
        title: "Soft Skills Lab",
        body: "Communication, customer service, and confidence — real-world customer interaction builds the responsibility employers actually hire for.",
        image: {
          src: unsplash("photo-1531482615713-2afd69097998", 1200),
          alt: "Young professionals in a training session",
        },
      },
      {
        chip: "Partnership",
        title: "Job Placement Cell",
        body: "A network of 30+ partner employers, interview preparation, and a full year of follow-up — or seed capital and a toolkit for those who choose self-employment.",
        image: {
          src: unsplash("photo-1556761175-b413da4baf72", 1200),
          alt: "Team members discussing at an office table",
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
          src: unsplash("photo-1521737711867-e3b97375f902"),
          alt: "Young trainees working together on a project",
        },
      },
      {
        title: "Leaders, not just earners",
        paragraphs: [
          "Graduates join our Youth Leader network, mentoring the next batch of trainees and organising community drives — from tree planting to blood donation camps. Skills feed families; leadership transforms neighbourhoods.",
        ],
        image: {
          src: unsplash("photo-1529156069898-49953e39b3ac"),
          alt: "Group of young friends celebrating together",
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
        src: unsplash("photo-1488521787991-ed7bbaae773c"),
        alt: "Volunteer handing food to a person in need",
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
          src: unsplash("photo-1593113598332-cd288d649433", 1200),
          alt: "Volunteers packing food boxes for distribution",
        },
      },
      {
        chip: "Active",
        title: "Dry Ration Kits",
        body: "Two-week family kits — rice, lentils, oil, salt, and essentials — delivered to the doorstep when a breadwinner falls ill or work disappears, keeping households stable through crisis.",
        image: {
          src: unsplash("photo-1547496502-affa22d38842", 1200),
          alt: "Bowls of freshly prepared food",
        },
      },
      {
        chip: "Expanding",
        title: "Child Nutrition Program",
        body: "Regular, nourishing meals for every child in our education program — because a full stomach is the first school supply, and often the reason a child comes to class at all.",
        image: {
          src: unsplash("photo-1600861194942-f883de0dfe96", 1200),
          alt: "Donation box filled with food supplies",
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
          src: unsplash("photo-1504674900247-0877df9cc836"),
          alt: "Freshly cooked meal ready to serve",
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
          src: unsplash("photo-1532629345422-7515f3d16bb6"),
          alt: "Hands offering support with a small gift",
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
        src: unsplash("photo-1547683905-f686c993aae5"),
        alt: "Flooded river landscape after heavy monsoon rain",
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
          src: unsplash("photo-1428592953211-077101b2021b", 1200),
          alt: "Heavy monsoon rain falling on a street",
        },
      },
      {
        chip: "Rapid",
        title: "Boat Supply Lines",
        body: "Boats loaded with dry food, drinking water, oral saline, and candles reach villages cut off by floodwater — prioritising children, expectant mothers, and the elderly.",
        image: {
          src: unsplash("photo-1545276070-ec815f01c6ec", 1200),
          alt: "Boat moving across open water",
        },
      },
      {
        chip: "Ongoing",
        title: "Rebuild Grants",
        body: "House-repair grants, replacement livestock, seeds for the next planting season, and cash support that lets families restart with dignity rather than debt.",
        image: {
          src: unsplash("photo-1469571486292-0ba58a3f068b", 1200),
          alt: "Community members standing together at sunset",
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
          src: unsplash("photo-1561553873-e8491a564fd0"),
          alt: "Rickshaw moving through monsoon rain",
        },
      },
      {
        title: "The long road home",
        paragraphs: [
          "Relief does not end when the flood does. We follow families through every phase — rescue and evacuation, emergency shelter and food, and finally rebuilding — helping people return home and restart their livelihoods.",
        ],
        image: {
          src: unsplash("photo-1593113598332-cd288d649433"),
          alt: "Relief volunteers organising emergency supply boxes",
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
