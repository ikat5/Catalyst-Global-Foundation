import CtaBanner from "@/components/CtaBanner";
import DonationWidget from "@/components/DonationWidget";
import FocusCard from "@/components/FocusCard";
import HeroSlider from "@/components/HeroSlider";
import Icon from "@/components/Icon";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import StatsBanner from "@/components/StatsBanner";
import StoryCard from "@/components/StoryCard";
import {
  focusCards,
  heroSlides,
  impactStats,
  projects,
  stories,
} from "@/lib/home";

const givingPoints = [
  "100% of designated gifts reach the chosen cause",
  "Quarterly impact reports with photos from the field",
  "Local volunteers deliver every taka's worth in person",
];

export default function HomePage() {
  return (
    <>
      <HeroSlider slides={heroSlides} />

      {/* Our Focus */}
      <section className="bg-brand-50/60 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              kicker="What we do"
              title="Our Focus"
              description="Six programs, one goal: helping people stand on their own feet with dignity."
            />
          </Reveal>
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {focusCards.map((item, index) => (
              <Reveal key={item.title} delay={index * 100} className="h-full">
                <FocusCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StatsBanner stats={impactStats} />

      {/* Donation */}
      <section id="donate" className="scroll-mt-24 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <SectionHeading
              align="left"
              kicker="Donate"
              title="Small gifts, outsized impact"
              description="৳250 serves five hot meals. ৳1,000 keeps a child in school for a month. ৳15,000 trains a young person into their first job. Choose an amount — we'll put it to work where you direct it."
            />
            <ul className="mt-8 space-y-4">
              {givingPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm font-semibold text-ink-500">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                    <Icon name="check" className="h-3.5 w-3.5" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={150}>
            <DonationWidget />
          </Reveal>
        </div>
      </section>

      {/* Our Projects */}
      <section id="projects" className="scroll-mt-24 bg-brand-50/60 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              kicker="On the ground"
              title="Our Projects"
              description="From learning centres to flood boats — the running initiatives your support keeps alive."
            />
          </Reveal>
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project.title} delay={index * 100} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Field stories */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              kicker="Updates"
              title="Stories from the Field"
              description="Real people, real progress — dispatches from our volunteers and beneficiaries."
            />
          </Reveal>
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {stories.map((story, index) => (
              <Reveal key={story.title} delay={index * 100} className="h-full">
                <StoryCard story={story} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Be the catalyst someone is waiting for"
        body="Join as a volunteer, sponsor a child, or fund a project. Whatever you give — time, skill, or money — it becomes someone's turning point."
        buttonLabel="Donate Now"
        buttonHref="/#donate"
      />
    </>
  );
}
