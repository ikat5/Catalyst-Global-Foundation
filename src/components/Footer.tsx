import Image from "next/image";
import Link from "next/link";
import Icon, { type IconName } from "./Icon";
import { focusLinks, site } from "@/lib/site";

const usefulLinks: { label: string; href: string }[] = [
  { label: "General Donation", href: "/#donate" },
  ...focusLinks.map((item) => ({ label: item.label, href: item.href })),
];

const socials: { name: IconName; label: string }[] = [
  { name: "facebook", label: "Facebook" },
  { name: "twitter", label: "Twitter" },
  { name: "linkedin", label: "LinkedIn" },
  { name: "youtube", label: "YouTube" },
  { name: "instagram", label: "Instagram" },
];

const paymentMethods = ["VISA", "Mastercard", "bKash", "Nagad", "Rocket", "G Pay"];

const legalLinks = ["Privacy", "Terms", "Refund"];

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="CGF Logo"
                width={48}
                height={48}
                className="h-12 w-12 rounded-full object-contain"
              />
              <span className="leading-tight">
                <span className="block text-lg font-extrabold tracking-tight text-ink-900">
                  Catalyst Global
                </span>
                <span className="block text-xs font-semibold uppercase tracking-widest text-brand-600">
                  Foundation &mdash; CGF
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-500">
              {site.name} is a non-profit organization that empowers
              underprivileged individuals and communities in Bangladesh through
              education, youth development, food security, and emergency flood
              relief.
            </p>
          </div>

          {/* Useful links */}
          <div>
            <h3 className="text-lg font-extrabold uppercase tracking-wide text-ink-900">
              Useful Links
            </h3>
            <ul className="mt-6 space-y-3.5">
              {usefulLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm font-semibold text-brand-600 transition-colors duration-300 hover:text-brand-700 hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-extrabold uppercase tracking-wide text-ink-900">
              Get in Touch
            </h3>
            <ul className="mt-6 space-y-4 text-sm text-ink-500">
              <li className="flex gap-3">
                <Icon name="map-pin" className="h-5 w-5 shrink-0 text-brand-600" />
                {site.address}
              </li>
              <li className="flex gap-3">
                <Icon name="mail" className="h-5 w-5 shrink-0 text-brand-600" />
                <a
                  href={`mailto:${site.email}`}
                  className="font-semibold text-brand-600 transition-colors duration-300 hover:text-brand-700"
                >
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Icon name="phone" className="h-5 w-5 shrink-0 text-brand-600" />
                {site.phone}
              </li>
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  aria-label={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-500 text-white transition-all duration-300 ease-in-out hover:-translate-y-1 hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/30"
                >
                  <Icon name={social.name} className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Payment strip */}
        <div className="mt-14 flex flex-col items-center gap-5 rounded-2xl border border-gray-200 px-6 py-6 md:flex-row md:justify-between">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="mr-2 text-sm font-bold text-ink-900">Pay With</span>
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="rounded-lg border border-gray-200 px-3.5 py-1.5 text-xs font-bold text-ink-500 transition-all duration-300 hover:border-brand-500 hover:text-brand-600"
              >
                {method}
              </span>
            ))}
          </div>
          <p className="text-xs font-bold uppercase tracking-wider text-ink-400">
            Verified by <span className="text-ink-900">SSLCommerz</span>
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-100">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-sm sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="text-ink-500">
            <p className="font-bold text-ink-900">
              Registered Nonprofit Organization, Government of Bangladesh.
            </p>
            <p className="mt-1">
              &copy; {new Date().getFullYear()} {site.name} all rights reserved
            </p>
          </div>
          <ul className="flex gap-6">
            {legalLinks.map((label) => (
              <li key={label}>
                <a
                  href="#"
                  className="cursor-default font-semibold text-ink-500 transition-colors duration-300 hover:text-brand-600"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
