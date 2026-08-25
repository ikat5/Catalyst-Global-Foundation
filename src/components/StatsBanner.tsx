import type { FocusStat } from "@/lib/focus";

interface StatsBannerProps {
  title?: string;
  stats: readonly FocusStat[];
}

/** Full-width green impact strip, e.g. "300+ Students supported". */
export default function StatsBanner({ title, stats }: StatsBannerProps) {
  return (
    <section className="relative overflow-hidden bg-brand-600 py-16">
      {/* Soft radial glow, matching the reference site's banner texture */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at top left, rgba(126,234,234,0.25), transparent 55%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {title && (
          <h2 className="mb-12 text-center text-2xl font-extrabold tracking-tight text-white md:text-3xl">
            {title}
          </h2>
        )}
        <dl className="grid grid-cols-2 gap-10 text-center lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dd className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">
                {stat.value}
              </dd>
              <dt className="mt-2 text-sm font-semibold uppercase tracking-wider text-brand-100">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
