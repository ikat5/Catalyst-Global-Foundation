import Image from "next/image";
import Icon from "./Icon";
import type { StoryItem } from "@/lib/home";

interface StoryCardProps {
  story: StoryItem;
}

export default function StoryCard({ story }: StoryCardProps) {
  return (
    <article className="group h-full overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-100 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={story.image.src}
          alt={story.image.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider">
          <span className="text-brand-600">{story.category}</span>
          <span className="h-1 w-1 rounded-full bg-ink-400" />
          <time className="text-ink-400">{story.date}</time>
        </div>
        <h3 className="mt-3 text-lg font-extrabold leading-snug tracking-tight text-ink-900">
          {story.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">{story.excerpt}</p>
        <a
          href="#"
          className="mt-5 inline-flex cursor-default items-center gap-2 text-sm font-bold text-brand-600"
        >
          Read story
          <Icon
            name="arrow-right"
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>
      </div>
    </article>
  );
}
