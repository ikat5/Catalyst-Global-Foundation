import Link from "next/link";
import Icon from "./Icon";
import type { FocusCardItem } from "@/lib/home";

interface FocusCardProps {
  item: FocusCardItem;
}

export default function FocusCard({ item }: FocusCardProps) {
  const isLive = item.href !== "#";

  const card = (
    <article className="group h-full rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-100 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-500 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
        <Icon name={item.icon} className="h-7 w-7" />
      </div>
      <h3 className="mt-6 text-lg font-extrabold tracking-tight text-ink-900">
        {item.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-ink-500">{item.description}</p>
      <span
        className={`mt-6 inline-flex items-center gap-2 text-sm font-bold ${
          isLive ? "text-brand-600" : "text-ink-400"
        }`}
      >
        {isLive ? "Learn more" : "Coming soon"}
        {isLive && (
          <Icon
            name="arrow-right"
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        )}
      </span>
    </article>
  );

  return isLive ? (
    <Link href={item.href} className="block h-full">
      {card}
    </Link>
  ) : (
    card
  );
}
