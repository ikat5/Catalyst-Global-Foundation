import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBanner from "@/components/CtaBanner";
import Icon from "@/components/Icon";
import ProgramCard from "@/components/ProgramCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import StatsBanner from "@/components/StatsBanner";
import { focusPages, getFocusPage } from "@/lib/focus";

interface FocusPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return focusPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: FocusPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getFocusPage(slug);
  return page
    ? { title: page.title, description: page.hero.description }
    : { title: "Focus" };
}

export default async function FocusDetailPage({ params }: FocusPageProps) {
  const { slug } = await params;
  const page = getFocusPage(slug);

  if (!page) notFound();

  const otherPages = focusPages.filter((other) => other.slug !== page.slug);

  return (
    <>
      {/* Split hero: headline left, floating-badge photo right */}
      <section className="overflow-hidden bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-brand-500">
              {page.hero.kicker}
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-ink-900 sm:text-5xl xl:text-6xl">
              {page.hero.titleStart}{" "}
              <span className="text-brand-500">{page.hero.titleHighlight}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-500 md:text-lg">
              {page.hero.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/#donate"
                className="rounded-full bg-brand-500 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-500/25 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:bg-brand-600"
              >
                Donate Now
              </Link>
              <Link
                href="/#projects"
                className="rounded-full border-2 border-gray-200 px-8 py-3.5 text-sm font-bold text-ink-900 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-brand-500 hover:text-brand-600"
              >
                See Projects
              </Link>
            </div>
          </Reveal>

          <Reveal delay={150} className="relative pb-10 pl-4 sm:pl-10">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl">
              <Image
                src={page.hero.image.src}
                alt={page.hero.image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
              />
            </div>
            {/* Floating stat badge, as on the reference design */}
            <div className="absolute -bottom-0 left-0 flex h-28 w-28 animate-float flex-col items-center justify-center rounded-full bg-brand-600 text-center text-white shadow-xl sm:h-32 sm:w-32">
              <span className="text-2xl font-extrabold sm:text-3xl">
                {page.hero.badge.value}
              </span>
              <span className="mt-0.5 px-3 text-[10px] font-bold uppercase leading-tight tracking-wider text-brand-100">
                {page.hero.badge.label}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Program cards */}
      <section className="bg-brand-50/60 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading kicker={page.label} title={page.programsTitle} />
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {page.programs.map((program, index) => (
              <Reveal key={program.title} delay={index * 120}>
                <ProgramCard program={program} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating text/image sections */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 md:space-y-24 lg:px-8">
          {page.sections.map((section, index) => (
            <Reveal key={section.title}>
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div
                  className={`group relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg ${
                    index % 2 === 1 ? "lg:order-last" : ""
                  }`}
                >
                  <Image
                    src={section.image.src}
                    alt={section.image.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold tracking-tight text-ink-900 md:text-3xl">
                    {section.title}
                  </h3>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-4 text-base leading-relaxed text-ink-500">
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="mt-6 space-y-3">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm font-semibold text-ink-500"
                        >
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                            <Icon name="check" className="h-3.5 w-3.5" />
                          </span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <StatsBanner title={page.statsTitle} stats={page.stats} />

      <CtaBanner
        title={page.cta.title}
        body={page.cta.body}
        buttonLabel={page.cta.button}
        buttonHref="/#donate"
      />

      {/* Cross-links to the other focus areas */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-widest text-ink-500">
            More ways we help
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {otherPages.map((other) => (
              <Link
                key={other.slug}
                href={`/focus/${other.slug}`}
                className="rounded-full border-2 border-gray-200 px-6 py-2.5 text-sm font-bold text-ink-500 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-brand-500 hover:text-brand-600"
              >
                {other.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
