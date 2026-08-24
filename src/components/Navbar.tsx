"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import { focusLinks, navLinks } from "@/lib/site";

/**
 * Global navigation bar. Per spec, "Focus" is the only live link — it opens a
 * dropdown on hover or click. Every other item is a visual placeholder.
 */
export default function Navbar() {
  const [focusOpen, setFocusOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const focusRef = useRef<HTMLDivElement>(null);

  // Close the Focus dropdown when clicking anywhere outside it.
  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (!focusRef.current?.contains(event.target as Node)) {
        setFocusOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const closeAll = () => {
    setFocusOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
      <nav
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3" onClick={closeAll}>
          <Image
            src="/logo.png"
            alt="CGF Logo"
            width={48}
            height={48}
            priority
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

        {/* Desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) =>
            link.active ? (
              <div key={link.label} ref={focusRef} className="group relative">
                <button
                  type="button"
                  onClick={() => setFocusOpen((open) => !open)}
                  aria-expanded={focusOpen}
                  aria-haspopup="menu"
                  className="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold text-ink-900 transition-colors duration-300 hover:bg-brand-50 hover:text-brand-600"
                >
                  {link.label}
                  <Icon
                    name="chevron-down"
                    className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180"
                  />
                </button>

                {/* Dropdown — fades in and slides down on hover or click */}
                <div
                  className={`invisible absolute left-0 top-full pt-3 opacity-0 -translate-y-2 transition-all duration-300 ease-in-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 ${
                    focusOpen ? "visible translate-y-0 opacity-100" : ""
                  }`}
                >
                  <ul className="w-64 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-gray-100">
                    {focusLinks.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={closeAll}
                          className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-ink-500 transition-colors duration-300 hover:bg-brand-50 hover:text-brand-600"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              // Placeholder item: present visually, deliberately inert.
              <a
                key={link.label}
                href="#"
                onClick={(event) => event.preventDefault()}
                className="cursor-default rounded-full px-4 py-2 text-sm font-bold text-ink-500"
              >
                {link.label}
              </a>
            ),
          )}

          <Link
            href="/#donate"
            className="ml-3 rounded-full bg-brand-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-500/25 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:bg-brand-600"
          >
            Donate Now
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-label="Toggle menu"
          className="rounded-full p-2 text-ink-900 transition-colors hover:bg-brand-50 lg:hidden"
        >
          <Icon name={mobileOpen ? "close" : "menu"} className="h-6 w-6" />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-gray-100 bg-white transition-all duration-300 ease-in-out lg:hidden ${
          mobileOpen ? "max-h-[560px]" : "max-h-0 border-t-0"
        }`}
      >
        <div className="space-y-1 px-4 py-4">
          {navLinks.map((link) =>
            link.active ? (
              <div key={link.label}>
                <p className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand-600">
                  {link.label}
                </p>
                {focusLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeAll}
                    className="block rounded-xl px-6 py-2.5 text-sm font-semibold text-ink-500 transition-colors hover:bg-brand-50 hover:text-brand-600"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ) : (
              <a
                key={link.label}
                href="#"
                onClick={(event) => event.preventDefault()}
                className="block cursor-default rounded-xl px-4 py-2.5 text-sm font-bold text-ink-500"
              >
                {link.label}
              </a>
            ),
          )}
          <Link
            href="/#donate"
            onClick={closeAll}
            className="mt-2 block rounded-full bg-brand-500 px-6 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-brand-600"
          >
            Donate Now
          </Link>
        </div>
      </div>
    </header>
  );
}
