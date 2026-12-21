"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { generalWhatsappUrl } from "@/lib/whatsapp";
import { ArrowRightIcon, CheckIcon, WhatsAppIcon } from "@/components/ui/Icons";

const TRUST_CHIPS = [
  "Best-Price Guarantee",
  "Free Hurghada Hotel Pick-Up",
  "Instant WhatsApp Booking",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[48vh] items-center overflow-hidden bg-ocean-950 py-12 sm:min-h-[54vh] sm:py-16 lg:min-h-[62vh] lg:py-22"
    >
      {/* Official Safari Hurghada panoramic Desert + Red Sea hero */}
      <motion.div
        initial={{ scale: 1.07 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src="/images/sections/hero.webp"
          alt="Travelers riding a red quad bike at golden sunset in Hurghada desert with Safari Hurghada"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          quality={85}
          className="object-cover object-[center_28%]"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-r from-ink-900/90 via-ocean-950/55 to-transparent" />

      {/* Warm desert & ocean ambient glows */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -14, 0], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-10 left-[22%] h-56 w-56 rounded-full bg-brand-500/25 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 12, 0], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-10 right-[15%] h-52 w-52 rounded-full bg-ocean-500/25 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="font-[family-name:var(--font-script)] text-2xl text-brand-400 sm:text-3xl"
          >
            Excursions &amp; Desert Tours
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="mt-1.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Hurghada Desert Safaris &amp; Red Sea Adventures
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
            className="mt-3 text-base leading-relaxed text-white/90 sm:text-lg"
          >
            VIP desert safaris, quad biking, horse riding, Red Sea snorkeling, diving,
            and day tours to Luxor &amp; Cairo — direct with trusted local experts.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <a
              href="#trips"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-brand-500 px-6 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-600 active:scale-[0.98]"
            >
              <span>Explore Trips</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={generalWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-whatsapp px-6 text-sm font-semibold text-white shadow-lg transition hover:bg-whatsapp-hover active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Book on WhatsApp</span>
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34, ease: "easeOut" }}
            className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-white/90 sm:text-sm"
          >
            {TRUST_CHIPS.map((chip) => (
              <li key={chip} className="inline-flex items-center gap-1.5">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-white">
                  <CheckIcon className="h-3 w-3" />
                </span>
                {chip}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
