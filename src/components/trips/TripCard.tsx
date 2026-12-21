"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Trip } from "@/types/trip";
import { formatAvailableDays, formatDuration, formatMoney } from "@/lib/format";
import { CalendarIcon, ClockIcon, MapPinIcon, WhatsAppIcon } from "@/components/ui/Icons";

interface TripCardProps {
  trip: Trip;
  onBook: (trip: Trip) => void;
  onViewDetails: (trip: Trip) => void;
}

export function TripCard({ trip, onBook, onViewDetails }: TripCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 1, y: 0, scale: 1 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-ocean-900/10 bg-white shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-ocean-950">
        <Image
          src={trip.images[0]}
          alt={trip.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/65 via-transparent to-transparent" />

        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center rounded-full bg-white px-3 py-1.5 text-xs font-bold leading-none text-ocean-900 shadow-sm">
            {trip.category}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-ocean-900/85 px-2.5 py-1.5 text-xs font-semibold leading-none text-white backdrop-blur-xs">
            <MapPinIcon className="h-3 w-3 text-brand-400" />
            {trip.destination}
          </span>
        </div>

        <div className="absolute right-3 bottom-3 rounded-2xl bg-white/95 px-3 py-1.5 text-right shadow-md backdrop-blur-xs transition-transform duration-300 group-hover:scale-105">
          <span className="block text-[10px] font-semibold text-ink-500 uppercase">Adult</span>
          <span className="text-lg font-extrabold leading-none text-brand-600">
            {formatMoney(trip.adultPrice, trip.currency)}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-500">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 font-medium">
              <ClockIcon className="h-3.5 w-3.5 text-brand-500" />
              {trip.startTime}
            </span>
            <span className="inline-flex items-center gap-1 font-medium">
              <CalendarIcon className="h-3.5 w-3.5 text-brand-500" />
              {formatDuration(trip.durationValue, trip.durationUnit)}
            </span>
          </div>
          <span className="rounded-full bg-surface-100 px-2.5 py-0.5 text-[11px] font-semibold text-ocean-800">
            {formatAvailableDays(trip.availableDays)}
          </span>
        </div>

        <h3 className="mt-2.5 line-clamp-2 text-lg font-bold tracking-tight text-ink-900 transition group-hover:text-brand-600">
          {trip.title}
        </h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-500">
          {trip.shortDescription}
        </p>

        {trip.childPrice > 0 && (
          <p className="mt-3 text-xs font-medium text-ink-500">
            Child ticket:{" "}
            <strong className="font-bold text-ocean-800">
              {formatMoney(trip.childPrice, trip.currency)}
            </strong>
          </p>
        )}

        <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-ocean-900/10 pt-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onBook(trip)}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-whatsapp px-4 text-xs font-semibold text-white shadow-xs transition hover:bg-whatsapp-hover active:scale-[0.97]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>Book on WhatsApp</span>
          </button>
          <button
            type="button"
            onClick={() => onViewDetails(trip)}
            className="inline-flex h-11 items-center justify-center rounded-full border border-brand-500/40 bg-brand-50/70 px-4 text-xs font-semibold text-brand-700 transition hover:border-brand-500 hover:bg-brand-500 hover:text-white active:scale-[0.97]"
          >
            View Trip Details
          </button>
        </div>
      </div>
    </motion.article>
  );
}
