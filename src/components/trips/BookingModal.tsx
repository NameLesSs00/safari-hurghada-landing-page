"use client";

import type { Trip } from "@/types/trip";
import { formatDuration, formatMoney } from "@/lib/format";
import { Modal } from "@/components/ui/Modal";
import { BookingForm } from "@/components/trips/BookingForm";
import { ClockIcon } from "@/components/ui/Icons";

interface BookingModalProps {
  trip: Trip | null;
  onClose: () => void;
}

export function BookingModal({ trip, onClose }: BookingModalProps) {
  return (
    <Modal
      open={Boolean(trip)}
      onClose={onClose}
      title={trip ? `Book ${trip.title}` : "Book Trip"}
      size="md"
    >
      {trip && (
        <div className="flex h-full min-h-0 flex-col sm:h-auto sm:max-h-[90dvh]">
          <div className="shrink-0 border-b border-ocean-900/10 bg-surface-100 px-5 py-4 pr-14">
            <span className="inline-flex items-center rounded-full bg-brand-500 px-3 py-1 text-[11px] font-bold leading-none text-white uppercase">
              WhatsApp Booking
            </span>
            <h2 className="mt-1.5 text-lg font-bold leading-snug text-ink-900">
              {trip.title}
            </h2>
            <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-ink-700">
              <span className="font-bold text-brand-600">
                {formatMoney(trip.adultPrice, trip.currency)}{" "}
                <span className="font-normal text-ink-500">/ adult</span>
              </span>
              {trip.childPrice > 0 && (
                <span className="font-semibold text-ocean-700">
                  {formatMoney(trip.childPrice, trip.currency)}{" "}
                  <span className="font-normal text-ink-500">/ child</span>
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-ink-500">
                <ClockIcon className="h-3.5 w-3.5 text-brand-500" />
                {trip.startTime} · {formatDuration(trip.durationValue, trip.durationUnit)}
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4">
            <BookingForm key={trip.id} trip={trip} idPrefix="modal-book" onSuccess={onClose} />
          </div>
        </div>
      )}
    </Modal>
  );
}
