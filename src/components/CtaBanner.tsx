import Link from "next/link";

interface CtaBannerProps {
  title: string;
  body: string;
  buttonLabel: string;
  buttonHref: string;
}

/** Bottom-of-page call to action urging visitors to support the cause. */
export default function CtaBanner({
  title,
  body,
  buttonLabel,
  buttonHref,
}: CtaBannerProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-ink-900 px-6 py-16 text-center md:px-16">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at bottom right, rgba(46,149,154,0.4), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">{body}</p>
          <Link
            href={buttonHref}
            className="mt-8 inline-block rounded-full bg-brand-500 px-10 py-4 text-sm font-bold text-white shadow-lg shadow-brand-500/30 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:bg-brand-600"
          >
            {buttonLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
