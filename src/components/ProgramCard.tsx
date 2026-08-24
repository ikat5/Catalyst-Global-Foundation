import Image from "next/image";
import type { FocusProgram } from "@/lib/focus";

interface ProgramCardProps {
  program: FocusProgram;
}

/** Focus-page program card: image with a status chip, uppercase title, body. */
export default function ProgramCard({ program }: ProgramCardProps) {
  return (
    <article className="group h-full overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-56 overflow-hidden">
        <Image
          src={program.image.src}
          alt={program.image.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
        />
        <span className="absolute right-4 top-4 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-600 shadow backdrop-blur">
          {program.chip}
        </span>
      </div>
      <div className="p-6 md:p-7">
        <h3 className="text-lg font-extrabold uppercase tracking-wide text-ink-900">
          {program.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-500">{program.body}</p>
      </div>
    </article>
  );
}
