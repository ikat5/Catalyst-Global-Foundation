"use client";

import { useState, type FormEvent } from "react";
import Icon from "./Icon";

const PRESET_AMOUNTS = [500, 1000, 2500, 5000, 10000];

const CAUSES = [
  "Where it's needed most",
  "Education Program",
  "Youth Skill Development",
  "One Meal, One Hope",
  "Emergency Flood Relief",
];

type Frequency = "one-time" | "monthly";

const taka = (amount: number): string => `৳${amount.toLocaleString("en-US")}`;

/** Interactive donation card with preset amounts, custom input, and cause select. */
export default function DonationWidget() {
  const [frequency, setFrequency] = useState<Frequency>("one-time");
  const [amount, setAmount] = useState<number>(1000);
  const [customAmount, setCustomAmount] = useState("");
  const [cause, setCause] = useState(CAUSES[0]);
  const [submitted, setSubmitted] = useState(false);

  const effectiveAmount = customAmount ? Number(customAmount) : amount;

  const selectPreset = (value: number) => {
    setAmount(value);
    setCustomAmount("");
    setSubmitted(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-gray-100 md:p-8"
    >
      <h3 className="text-xl font-extrabold tracking-tight text-ink-900">
        Make a Donation
      </h3>
      <p className="mt-1 text-sm text-ink-500">
        Every taka goes further than you think.
      </p>

      {/* Frequency toggle */}
      <div className="mt-6 grid grid-cols-2 gap-1 rounded-full bg-gray-100 p-1">
        {(["one-time", "monthly"] as const).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setFrequency(option)}
            className={`rounded-full py-2.5 text-sm font-bold capitalize transition-all duration-300 ease-in-out ${
              frequency === option
                ? "bg-brand-500 text-white shadow"
                : "text-ink-500 hover:text-ink-900"
            }`}
          >
            {option === "one-time" ? "One-time" : "Monthly"}
          </button>
        ))}
      </div>

      {/* Preset amounts */}
      <div className="mt-5 grid grid-cols-3 gap-3">
        {PRESET_AMOUNTS.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => selectPreset(value)}
            className={`rounded-xl border-2 py-3 text-sm font-bold transition-all duration-300 ease-in-out ${
              !customAmount && amount === value
                ? "border-brand-500 bg-brand-50 text-brand-600"
                : "border-gray-200 text-ink-500 hover:border-brand-200 hover:text-brand-600"
            }`}
          >
            {taka(value)}
          </button>
        ))}

        {/* Custom amount */}
        <div className="relative">
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-ink-400">
            &#2547;
          </span>
          <input
            type="number"
            min={50}
            placeholder="Other"
            value={customAmount}
            onChange={(event) => {
              setCustomAmount(event.target.value);
              setSubmitted(false);
            }}
            className={`w-full rounded-xl border-2 py-3 pl-8 pr-2 text-sm font-bold text-ink-900 outline-none transition-all duration-300 placeholder:font-semibold placeholder:text-ink-400 ${
              customAmount
                ? "border-brand-500 bg-brand-50"
                : "border-gray-200 hover:border-brand-200 focus:border-brand-500"
            }`}
          />
        </div>
      </div>

      {/* Cause selector */}
      <label className="mt-5 block">
        <span className="text-xs font-bold uppercase tracking-widest text-ink-500">
          Choose your cause
        </span>
        <select
          value={cause}
          onChange={(event) => setCause(event.target.value)}
          className="mt-2 w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-ink-900 outline-none transition-colors duration-300 focus:border-brand-500"
        >
          {CAUSES.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        className="mt-6 w-full rounded-full bg-brand-500 py-4 text-sm font-bold text-white shadow-lg shadow-brand-500/25 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:bg-brand-600"
      >
        Donate {taka(effectiveAmount || 0)}
        {frequency === "monthly" && " / month"}
      </button>

      {submitted && (
        <p className="mt-4 flex items-start gap-2 rounded-xl bg-brand-50 p-4 text-sm font-semibold text-brand-700">
          <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0" />
          Thank you! This demo site isn&apos;t connected to a payment gateway yet
          &mdash; your {taka(effectiveAmount || 0)} pledge for &ldquo;{cause}&rdquo;
          was recorded locally.
        </p>
      )}
    </form>
  );
}
