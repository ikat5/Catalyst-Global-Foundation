"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { HeroSlide } from "@/lib/home";

const SLIDE_INTERVAL_MS = 6000;

interface HeroSliderProps {
  slides: HeroSlide[];
}

/** Full-width auto-advancing hero with cross-fading slides. */
export default function HeroSlider({ slides }: HeroSliderProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setCurrent((index) => (index + 1) % slides.length),
      SLIDE_INTERVAL_MS,
    );
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative h-[85vh] max-h-[820px] min-h-[560px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.title}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={index !== current}
        >
          {/* Slow Ken Burns zoom while the slide is active */}
          <Image
            src={slide.image.src}
            alt={slide.image.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            className={`object-cover transition-transform duration-[8000ms] ease-out ${
              index === current ? "scale-110" : "scale-100"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-900/85 via-ink-900/50 to-ink-900/20" />

          <div className="absolute inset-0 flex items-center">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl text-white">
                <p className="inline-block rounded-full bg-brand-500/90 px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
                  {slide.kicker}
                </p>
                <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
                  {slide.title}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
                  {slide.subtitle}
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/#donate"
                    className="rounded-full bg-brand-500 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-500/30 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:bg-brand-600"
                  >
                    Donate Now
                  </Link>
                  <Link
                    href="/#projects"
                    className="rounded-full border-2 border-white/70 px-8 py-3.5 text-sm font-bold text-white transition-all duration-300 ease-in-out hover:-translate-y-1 hover:bg-white hover:text-ink-900"
                  >
                    See Projects
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2.5">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 ease-in-out ${
              index === current ? "w-8 bg-white" : "w-2.5 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
