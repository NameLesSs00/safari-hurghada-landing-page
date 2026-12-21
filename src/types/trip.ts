export interface ApiTripImage {
  id: number;
  imageUrl: string;
  isPrimary: boolean;
}

export interface ApiDestinationInfo {
  id: number;
  name: string | null;
  imageUrl: string | null;
  isFeatured: boolean;
}

export interface ApiTrip {
  id: number;
  markerID: string;
  destinationInfo: ApiDestinationInfo | null;
  destination: string | null;
  name: string;
  description: string;
  timeFrom: string;
  durationValue: number;
  durationTypeName: string;
  adultPrice: number;
  childPrice: number;
  currencyName: string;
  isActive: boolean;
  tripTypeName: string;
  createdBy: string;
  createdAt: string;
  highlights: string[];
  includes: string[];
  excludes: string[];
  whatToBring: string[];
  availableDays: string[];
  images: ApiTripImage[];
}

export interface ApiTripsResponse {
  success: boolean;
  message: string;
  data: ApiTrip[];
}

export interface Trip {
  id: number;
  markerID: string;
  title: string;
  category: string;
  destination: string;
  shortDescription: string;
  descriptionParagraphs: string[];
  adultPrice: number;
  childPrice: number;
  currency: string;
  startTime: string;
  durationValue: number;
  durationUnit: string;
  images: string[];
  highlights: string[];
  includes: string[];
  excludes: string[];
  whatToBring: string[];
  availableDays: string[];
}
