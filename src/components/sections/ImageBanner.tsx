"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRightIcon } from "@/components/ui/Icons";

const HIGHLIGHTS = [
  { value: "320+", label: "Sunny Days a Year" },
  { value: "100%", label: "Local Hurghada Team" },
  { value: "24/7", label: "WhatsApp Support" },
];

export function ImageBanner() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.02, 1.08]);

  return (
    <section
      ref={containerRef}
      id="experience"
      aria-labelledby="experience-heading"
      className="relative isolate flex min-h-[58vh] items-center overflow-hidden bg-ocean-950 py-20 sm:min-h-[64vh] sm:py-24 lg:min-h-[70vh] lg:py-28"
    >
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="pointer-events-none absolute -inset-y-16 inset-x-0 -z-10"
      >
        <Image
          src="/images/sections/banner.webp"
          alt="Amwaj Island white sand beach and turquoise Red Sea waters with excursion boats in Hurghada"
          fill
          sizes="100vw"
          quality={85}
          className="object-cover object-[center_72%]"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ocean-950/90 via-ocean-900/58 to-ocean-900/12" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center rounded-full bg-brand-500 px-4 py-1.5 text-xs font-extrabold leading-none tracking-wider text-white uppercase shadow-sm"
          >
            Desert, Sea &amp; Ancient Egypt
          </motion.span>
          <motion.h2
            id="experience-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            From Golden Dunes to Coral Reefs
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="mt-4 max-w-2xl text-base leading-relaxed text-ocean-100/95 sm:text-lg"
          >
            Ride quad bikes across the Eastern Desert under star-filled skies, dive into
            crystal-clear Red Sea lagoons, or stand before the temples of Luxor and the
            Pyramids of Giza — all seamlessly organized from Hurghada.
          </motion.p>

          <div className="mt-8 grid max-w-xl grid-cols-3 gap-3 sm:gap-4">
            {HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -4, scale: 1.03 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: 0.22 + idx * 0.08 }}
                className="rounded-2xl border border-white/20 bg-white/12 p-4 backdrop-blur-md"
              >
                <p className="text-xl font-extrabold text-brand-400 sm:text-2xl">
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs text-white/90 sm:text-sm">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.38 }}
            className="mt-7"
          >
            <a
              href="#trips"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-ocean-900 shadow-lg transition hover:bg-surface-100 active:scale-[0.98]"
            >
              <span>Browse Live Trips</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
