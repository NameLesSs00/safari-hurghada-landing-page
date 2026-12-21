"use client";

import { useRef } from "react";
import type { Trip } from "@/types/trip";
import { formatAvailableDays, formatDuration, formatMoney } from "@/lib/format";
import { Modal } from "@/components/ui/Modal";
import { Gallery } from "@/components/trips/Gallery";
import { BookingForm } from "@/components/trips/BookingForm";
import {
  BackpackIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  MapPinIcon,
  SparklesIcon,
  WhatsAppIcon,
  XIcon,
} from "@/components/ui/Icons";

interface TripDetailsModalProps {
  trip: Trip | null;
  onClose: () => void;
}

export function TripDetailsModal({ trip, onClose }: TripDetailsModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const bookingSectionRef = useRef<HTMLDivElement>(null);

  const scrollToBooking = () => {
    const container = scrollContainerRef.current;
    const target = bookingSectionRef.current;
    if (container && target) {
      container.scrollTo({
        top: target.offsetTop - 16,
        behavior: "smooth",
      });
    }
  };

  return (
    <Modal open={Boolean(trip)} onClose={onClose} title={trip?.title ?? "Trip Details"} size="xl">
      {trip && (
        <div className="flex h-full min-h-0 flex-col">
          {/* Scrollable Content Area (Details + Booking Form directly below) */}
          <div
            ref={scrollContainerRef}
            className="flex-1 overflow-y-auto px-4 pt-5 pb-8 sm:px-8 sm:pt-7"
          >
            <div className="pr-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-brand-500 px-3 py-1 text-xs font-bold leading-none text-white">
                  {trip.category}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-ocean-900 px-3 py-1 text-xs font-bold leading-none text-white">
                  <MapPinIcon className="h-3 w-3 text-brand-400" />
                  {trip.destination}
                </span>
                <span className="inline-flex items-center rounded-full bg-surface-100 px-3 py-1 text-xs font-bold leading-none text-ocean-800">
                  {formatAvailableDays(trip.availableDays)}
                </span>
              </div>

              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">
                {trip.title}
              </h2>
            </div>

            <div className="mt-5">
              <Gallery key={trip.id} images={trip.images} title={trip.title} />
            </div>

            {/* Key Facts */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex items-center gap-3 rounded-2xl border border-ocean-900/10 bg-surface-100 px-4 py-3.5 shadow-2xs">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                  <ClockIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wider text-ink-500 uppercase">
                    Start Time
                  </p>
                  <p className="truncate text-sm font-bold text-ink-900">{trip.startTime}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-ocean-900/10 bg-surface-100 px-4 py-3.5 shadow-2xs">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ocean-100 text-ocean-700">
                  <CalendarIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wider text-ink-500 uppercase">
                    Duration
                  </p>
                  <p className="truncate text-sm font-bold text-ink-900">
                    {formatDuration(trip.durationValue, trip.durationUnit)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-ocean-900/10 bg-surface-100 px-4 py-3.5 shadow-2xs">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                  <MapPinIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wider text-ink-500 uppercase">
                    Destination
                  </p>
                  <p className="truncate text-sm font-bold text-ink-900">{trip.destination}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-ocean-900/10 bg-surface-100 px-4 py-3.5 shadow-2xs">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ocean-100 text-ocean-700">
                  <CalendarIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wider text-ink-500 uppercase">
                    Available Days
                  </p>
                  <p className="text-sm font-bold leading-snug text-ink-900">
                    {formatAvailableDays(trip.availableDays)}
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mt-7">
              <h3 className="text-lg font-bold text-ink-900">About This Trip</h3>
              <div className="mt-2.5 space-y-3 text-sm leading-relaxed text-ink-700 sm:text-base">
                {trip.descriptionParagraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Highlights */}
            {trip.highlights.length > 0 && (
              <div className="mt-7">
                <h3 className="flex items-center gap-2 text-lg font-bold text-ink-900">
                  <SparklesIcon className="h-5 w-5 text-brand-500" />
                  Highlights
                </h3>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {trip.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl bg-surface-100 px-3.5 py-2.5 text-sm text-ink-900"
                    >
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Includes & Excludes */}
            {(trip.includes.length > 0 || trip.excludes.length > 0) && (
              <div className="mt-7 grid gap-5 md:grid-cols-2">
                {trip.includes.length > 0 && (
                  <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-5">
                    <h3 className="text-base font-bold text-emerald-950">What&apos;s Included</h3>
                    <ul className="mt-3 space-y-2 text-sm text-ink-900">
                      {trip.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {trip.excludes.length > 0 && (
                  <div className="rounded-2xl border border-brand-200/80 bg-brand-50/50 p-5">
                    <h3 className="text-base font-bold text-brand-700">What&apos;s Excluded</h3>
                    <ul className="mt-3 space-y-2 text-sm text-ink-900">
                      {trip.excludes.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <XIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* What to Bring */}
            {trip.whatToBring.length > 0 && (
              <div className="mt-7">
                <h3 className="flex items-center gap-2 text-lg font-bold text-ink-900">
                  <BackpackIcon className="h-5 w-5 text-ocean-600" />
                  What to Bring
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {trip.whatToBring.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center rounded-full border border-ocean-900/15 bg-surface-100 px-3.5 py-1.5 text-xs font-semibold leading-none text-ink-900"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Scrollable Inline Booking Form Section */}
            <div
              ref={bookingSectionRef}
              id="details-booking"
              className="mt-9 rounded-3xl border border-brand-500/25 bg-surface-100/80 p-5 shadow-sm sm:p-6"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-ocean-900/10 pb-3">
                <div>
                  <span className="inline-flex items-center rounded-full bg-brand-500 px-3 py-1 text-[11px] font-bold leading-none text-white uppercase">
                    Book This Trip
                  </span>
                  <h3 className="mt-2 text-xl font-extrabold tracking-tight text-ink-900">
                    Reserve Your Spot
                  </h3>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-ink-500">Adult / Child</p>
                  <p className="text-lg font-extrabold leading-none text-brand-600">
                    {formatMoney(trip.adultPrice, trip.currency)}
                    {trip.childPrice > 0 && (
                      <span className="text-xs font-semibold text-ocean-800">
                        {" "}
                        / {formatMoney(trip.childPrice, trip.currency)}
                      </span>
                    )}
                  </p>
                </div>
              </div>

              <BookingForm
                key={trip.id}
                trip={trip}
                idPrefix="details-book"
                compact
              />
            </div>
          </div>

          {/* Sticky Footer that smoothly scrolls to the form below */}
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-ocean-900/10 bg-white px-4 py-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgb(9_53_93/0.06)] sm:px-8 sm:py-3.5">
            <div>
              <p className="text-xs font-medium text-ink-500">
                Adult price {trip.childPrice > 0 ? `· Child ${formatMoney(trip.childPrice, trip.currency)}` : ""}
              </p>
              <p className="text-2xl font-extrabold text-ink-900">
                {formatMoney(trip.adultPrice, trip.currency)}
              </p>
            </div>
            <button
              type="button"
              onClick={scrollToBooking}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-whatsapp px-6 text-sm font-semibold text-white shadow-md transition hover:bg-whatsapp-hover active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-4.5 w-4.5" />
              <span>Book Below on WhatsApp</span>
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
