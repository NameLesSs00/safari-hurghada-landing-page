"use client";

import { motion } from "framer-motion";
import { generalWhatsappUrl } from "@/lib/whatsapp";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/ui/Icons";

const STEPS = [
  {
    step: "01",
    title: "Browse Live Trips",
    description:
      "Filter by activity type and open any excursion to see real photos, adult and child prices, inclusions, and available days.",
    accent: "text-brand-500",
    ring: "border-brand-500/30 bg-brand-50",
  },
  {
    step: "02",
    title: "Pick Your Date & Guests",
    description:
      "Select an available future date from the calendar, choose the number of adults and children, and add your hotel or notes.",
    accent: "text-ocean-700",
    ring: "border-ocean-600/30 bg-ocean-50",
  },
  {
    step: "03",
    title: "Send on WhatsApp",
    description:
      "Your booking details open pre-filled in WhatsApp so you can message our team directly and confirm availability.",
    accent: "text-whatsapp",
    ring: "border-whatsapp/30 bg-emerald-50",
  },
];

export function WhyUs() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative overflow-hidden border-y border-ocean-900/8 bg-surface-100 py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <p className="font-[family-name:var(--font-script)] text-2xl text-brand-500 sm:text-3xl">
              Simple &amp; Fast
            </p>
            <h2
              id="how-it-works-heading"
              className="mt-1 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl"
            >
              How to Book Your Trip
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-500 sm:text-base">
            No account or checkout forms needed — book any excursion in three quick
            steps directly via WhatsApp.
          </p>
        </motion.div>

        <div className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {/* Subtle connecting line across steps on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-brand-300 via-ocean-300 to-emerald-300 md:block"
          />

          {STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="relative flex flex-col rounded-3xl border border-ocean-900/8 bg-white p-7 shadow-[var(--shadow-card)]"
            >
              <div className="flex items-center gap-4">
                <span
                  className={`relative z-10 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border text-base font-extrabold ${item.ring} ${item.accent}`}
                >
                  {item.step}
                </span>
                <span className="h-px flex-1 bg-ocean-900/10 md:hidden" />
              </div>

              <h3 className="mt-5 text-xl font-bold tracking-tight text-ink-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a
            href="#trips"
            className="group inline-flex h-11 items-center gap-2 rounded-full bg-brand-500 px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-600 active:scale-[0.98]"
          >
            <span>Browse Trips</span>
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href={generalWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-whatsapp px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-whatsapp-hover active:scale-[0.98]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Ask on WhatsApp</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
