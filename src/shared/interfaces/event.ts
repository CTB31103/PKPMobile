import { IJoinable } from "./joinable";
import { MyImage } from "./myImage";

export enum EventTeamMemberRole {
  TicketScanners = "ticketScanners",
  Performers = "performers",
  Sponsors = "sponsors",
  Promoters = "promoters",
}

export const ALL_EVENT_TEAM_MEMBER_ROLES: EventTeamMemberRole[] = [
  EventTeamMemberRole.TicketScanners,
  EventTeamMemberRole.Performers,
  EventTeamMemberRole.Sponsors,
  EventTeamMemberRole.Promoters,
];

export enum EventKind {
  Draft = "Draft",
  Posted = "Posted",
}

export enum SellingType {
  Free = "Free",
  Both = "Both",
  Inapp = "Inapp",
  Seperate = "Seperate",
}

export const ALL_SELLING_TYPES = [
  SellingType.Free,
  SellingType.Both,
  SellingType.Inapp,
  SellingType.Seperate,
];

export interface IEvent {
  draftId: string;
  organizerId: string;
  eventId: string;

  title: string;
  desc: string;
  coverImage: string;
  images: MyImage[];
  tickets: string[];
  nationalities: string[];

  /**
   * Unsure If Needed
   */
  appliable: boolean;
  /**
   *
   */

  dates: IEventDate[];

  purchaseLocations: IJoinable;

  eventKind: EventKind;
  sellingType: SellingType;
}

export interface IEventDate {
  dateId: string;
  dateTime: number;
  endDateTime: number;
  format: string;
  startTime: string;
  endTime: string;

  ticketScanners: IJoinable;
  venues: IJoinable;
  services: IJoinable;
  performers: IJoinable;
  sponsors: IJoinable;
  promoters: IJoinable;
}

export interface IPostedEvent extends IEvent {
  doorMen: IEventDoorMan[];

  openToCustomer: boolean;
  likes: string[];
  userViews: string[];

  requestedCustomers: IJoinable[];
}

export interface IEventDoorMan {
  userId: string;
  first: string;
  last: string;
  email: string;

  disableAccess: boolean;

  isOnline: boolean;
  isScanning: boolean;

  scanned: string[];
}

export interface IDraft extends IEvent {
  syncedWithEvent: boolean;
}
