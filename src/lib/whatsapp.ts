import { siteConfig } from "@/lib/site";
import { formatDuration, formatMoney } from "@/lib/format";
import type { Trip } from "@/types/trip";

export interface BookingDetails {
  fullName: string;
  phone: string;
  tripDate: string;
  adults: number;
  children: number;
  email?: string;
  pickupLocation?: string;
  hotelName?: string;
  roomNumber?: string;
  notes?: string;
}

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const generalWhatsappUrl = whatsappUrl(
  "Hello Safari Hurghada! I would like more information about your trips and excursions.",
);

export function buildBookingMessage(trip: Trip, details: BookingDetails): string {
  const adults = Math.max(1, details.adults);
  const children = Math.max(0, details.children);
  const totalAmount = adults * trip.adultPrice + children * trip.childPrice;

  const lines = [
    "Hello Safari Hurghada! I would like to book a trip.",
    "",
    `*Trip:* ${trip.title}`,
    `*Destination:* ${trip.destination}`,
    `*Preferred date:* ${details.tripDate}`,
    `*Start time:* ${trip.startTime} (${formatDuration(trip.durationValue, trip.durationUnit)})`,
    `*Adults:* ${adults} (${formatMoney(trip.adultPrice, trip.currency)} each)`,
  ];

  if (children > 0) {
    lines.push(
      `*Children:* ${children} (${formatMoney(trip.childPrice, trip.currency)} each)`,
    );
  }

  lines.push(
    `*Estimated total:* ${formatMoney(totalAmount, trip.currency)}`,
    "",
    `*Full name:* ${details.fullName}`,
    `*Phone:* ${details.phone}`,
  );

  if (details.email) lines.push(`*Email:* ${details.email}`);
  if (details.pickupLocation) lines.push(`*Pick-up location:* ${details.pickupLocation}`);
  if (details.hotelName) lines.push(`*Hotel name:* ${details.hotelName}`);
  if (details.roomNumber) lines.push(`*Room number:* ${details.roomNumber}`);
  if (details.notes) lines.push(`*Extra notes:* ${details.notes}`);

  lines.push("", "Please confirm availability and pick-up time. Thank you!");
  return lines.join("\n");
}

export function bookingWhatsappUrl(trip: Trip, details: BookingDetails): string {
  return whatsappUrl(buildBookingMessage(trip, details));
}
