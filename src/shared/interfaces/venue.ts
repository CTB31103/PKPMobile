import { IAddress } from "./location";
import { MyImage } from "./myImage";

export enum VenueKind {
  HostVenu = "HostVenue",
  TicketVenu = "TicketVenue",
}

export type VenueAmmenities =
  | "Food Service's"
  | "Bottle Service's"
  | "Liqour Service's"
  | "Pool"
  | "Darts"
  | "Full Kitchen Access"
  | "Fridge Access"
  | "Oven Access"
  | "Microwave Access"
  | "Patio Access"
  | "Stage Access";

export const ALL_AMMENITIES: VenueAmmenities[] = [
  "Food Service's",
  "Bottle Service's",
  "Liqour Service's",
  "Pool",
  "Darts",
  "Full Kitchen Access",
  "Fridge Access",
  "Oven Access",
  "Microwave Access",
  "Patio Access",
  "Stage Access",
];

export type BaseFloorTypes =
  | "Basement"
  | "First Floor"
  | "Second Floor"
  | "Top Floor"
  | "Balcony";

export const ALL_BASE_FLOOR_TYPES = [
  "Basement",
  "First Floor",
  "Second Floor",
  "Top Floor",
  "Balcony",
];

export interface IFloorPlan {
  floorType: string;
  exitCount: number;
  restroomCount: number;
  barCount: number;
}

export interface IVenue {
  venueKind: VenueKind;
  venueId: string;
  hostId: string;
  name: string;
  address: IAddress;
}

export interface ITicketVenue extends IVenue {
  maxPrice: number;
  minPrice: number;
  eventId?: string;
  from?: string;
}

export interface IHostVenue extends IVenue {
  coverImage?: string;
  images?: MyImage[];
  ammenities: VenueAmmenities[];
  floorPlans: IFloorPlan[];
}
