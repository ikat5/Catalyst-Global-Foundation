import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import type { ProjectItem } from "@/lib/home";

interface ProjectCardProps {
  project: ProjectItem;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const isLive = project.href !== "#";

  const card = (
    <article className="group h-full overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-100 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-52 overflow-hidden">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-600 backdrop-blur">
          {project.category}
        </span>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-extrabold tracking-tight text-ink-900">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">
          {project.description}
        </p>
        <span
          className={`mt-5 inline-flex items-center gap-2 text-sm font-bold ${
            isLive ? "text-brand-600" : "text-ink-400"
          }`}
        >
          {isLive ? "View project" : "Details coming soon"}
          {isLive && (
            <Icon
              name="arrow-right"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          )}
        </span>
      </div>
    </article>
  );

  return isLive ? (
    <Link href={project.href} className="block h-full">
      {card}
    </Link>
  ) : (
    card
  );
}
