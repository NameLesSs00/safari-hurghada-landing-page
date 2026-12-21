"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimate } from "framer-motion";
import type { Trip } from "@/types/trip";
import { generalWhatsappUrl } from "@/lib/whatsapp";
import { TripCard } from "@/components/trips/TripCard";
import { BookingModal } from "@/components/trips/BookingModal";
import { TripDetailsModal } from "@/components/trips/TripDetailsModal";
import { ChevronLeftIcon, ChevronRightIcon, WhatsAppIcon } from "@/components/ui/Icons";

interface TripsProps {
  trips: Trip[];
  categories: string[];
}

export function Trips({ trips, categories }: TripsProps) {
  const filters = useMemo(() => ["All", ...categories], [categories]);

  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [bookingTrip, setBookingTrip] = useState<Trip | null>(null);
  const [detailsTrip, setDetailsTrip] = useState<Trip | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const carouselRef = useRef<HTMLDivElement>(null);
  const [trackScope, animateTrack] = useAnimate();
  const hasNudgedRef = useRef(false);
  const isUserInteractingRef = useRef(false);

  const visibleTrips =
    activeFilter === "All"
      ? trips
      : trips.filter((trip) => trip.category === activeFilter);

  const updateScrollButtons = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  const triggerPeekNudge = useCallback(() => {
    const el = carouselRef.current;
    if (!el || hasNudgedRef.current || isUserInteractingRef.current) return;
    if (el.scrollWidth <= el.clientWidth + 10) return;

    hasNudgedRef.current = true;

    animateTrack(
      trackScope.current,
      { x: [0, -78, -78, 0] },
      {
        duration: 1.5,
        times: [0, 0.35, 0.65, 1],
        ease: "easeInOut",
      },
    );
  }, [animateTrack, trackScope]);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    updateScrollButtons();

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          window.setTimeout(() => {
            triggerPeekNudge();
          }, 300);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    window.addEventListener("resize", updateScrollButtons);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [triggerPeekNudge, updateScrollButtons]);

  useEffect(() => {
    updateScrollButtons();
  }, [visibleTrips.length, updateScrollButtons]);

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const scrollCarouselBy = (direction: "prev" | "next") => {
    const el = carouselRef.current;
    if (!el) return;
    isUserInteractingRef.current = true;
    const distance = Math.round(el.clientWidth * 0.85);
    el.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="trips"
      aria-labelledby="trips-heading"
      onMouseEnter={triggerPeekNudge}
      className="bg-white py-12 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-[family-name:var(--font-script)] text-2xl text-brand-500">
            Handpicked Adventures
          </p>
          <h2
            id="trips-heading"
            className="mt-1 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl"
          >
            Popular Hurghada Trips &amp; Safaris
          </h2>
          <p className="mt-2 text-sm text-ink-500 sm:text-base">
            Live tours fetched directly from Safari Hurghada. Open any excursion for
            photos, inclusions, and available days — or book instantly on WhatsApp.
          </p>
        </div>

        {/* Full-width Dynamic Category Filter Pills */}
        {filters.length > 1 && (
          <div
            role="tablist"
            aria-label="Filter trips by category"
            className="no-scrollbar -mx-4 mt-6 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              const count =
                filter === "All"
                  ? trips.length
                  : trips.filter((t) => t.category === filter).length;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(filter)}
                  className={`relative inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold leading-none transition sm:text-sm ${
                    isActive
                      ? "border-brand-500 text-white shadow-sm"
                      : "border-ocean-900/12 bg-surface-100 text-ink-700 hover:border-brand-400/60 hover:bg-brand-50/60 hover:text-brand-700"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeTripCategory"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-brand-500"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{filter}</span>
                  <span
                    className={`relative z-10 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold leading-none ${
                      isActive
                        ? "bg-white/25 text-white"
                        : "bg-white text-ocean-800 shadow-2xs"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {trips.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-ocean-900/10 bg-surface-100 p-10 text-center">
            <p className="text-lg font-bold text-ink-900">
              Trips are currently being updated.
            </p>
            <p className="mt-2 text-sm text-ink-500">
              Message us on WhatsApp and our Hurghada team will send you today&apos;s
              latest desert safari and Red Sea excursion prices right away.
            </p>
            <a
              href={generalWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-whatsapp px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-whatsapp-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        ) : (
          <>
            {/* Mobile carousel controls + swipe hint */}
            {visibleTrips.length > 1 && (
              <div className="mt-6 flex items-center justify-between sm:hidden">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-ocean-900 px-3 py-1.5 text-xs font-bold leading-none text-white shadow-xs">
                  Swipe to explore ({visibleTrips.length})
                  <ChevronRightIcon className="h-3.5 w-3.5 text-brand-400" />
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous trip"
                    disabled={!canScrollPrev}
                    onClick={() => scrollCarouselBy("prev")}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border transition active:scale-95 ${
                      canScrollPrev
                        ? "border-ocean-900/15 bg-white text-ink-900 shadow-xs hover:bg-surface-100"
                        : "border-ocean-900/10 bg-surface-100 text-ink-300"
                    }`}
                  >
                    <ChevronLeftIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next trip"
                    disabled={!canScrollNext}
                    onClick={() => scrollCarouselBy("next")}
                    className={`flex h-9 w-9 items-center justify-center rounded-full transition active:scale-95 ${
                      canScrollNext
                        ? "bg-brand-500 text-white shadow-md hover:bg-brand-600"
                        : "border border-ocean-900/10 bg-surface-100 text-ink-300"
                    }`}
                  >
                    <ChevronRightIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Horizontal swipe carousel on mobile, clean grid on tablet/desktop */}
            <div
              ref={carouselRef}
              onScroll={updateScrollButtons}
              onTouchStart={() => {
                isUserInteractingRef.current = true;
              }}
              onWheel={() => {
                isUserInteractingRef.current = true;
              }}
              className="no-scrollbar -mx-4 mt-4 overflow-x-auto px-4 pt-1 pb-4 sm:mx-0 sm:mt-9 sm:overflow-visible sm:px-0 sm:pb-0"
            >
              <div
                ref={trackScope}
                className="flex flex-nowrap items-stretch gap-4 sm:grid sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {visibleTrips.map((trip) => (
                    <div
                      key={trip.id}
                      className="flex w-[84vw] max-w-[340px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                    >
                      <TripCard
                        trip={trip}
                        onBook={setBookingTrip}
                        onViewDetails={setDetailsTrip}
                      />
                    </div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </>
        )}
      </div>

      <BookingModal trip={bookingTrip} onClose={() => setBookingTrip(null)} />
      <TripDetailsModal
        trip={detailsTrip}
        onClose={() => setDetailsTrip(null)}
      />
    </section>
  );
}
