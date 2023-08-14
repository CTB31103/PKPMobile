import { IAddress } from "./location";
import { IBankAccount, ICardInfo } from "./paymentInfo";

export enum UserKind {
  Customer = "Customer",
  Admin = "Admin",
  Member = "Member",
}

export enum MemberRole {
  Vendor = "Vendor",
  Organizer = "Organizer",
  VenueHost = "VenueHost",
  Performer = "Performer",
  Promoter = "Promoter",
  Sponsor = "Sponsor",
}

export interface IBuisness {
  name: string;
  email: string;
  phone: string;
  url: string;
  address: IAddress;
}

export type BuisnessType =
  | "individual"
  | "company"
  | "government_entity"
  | "non_profit";

export interface IUser {
  userKind: string;
  userId: string;
  userName: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  notifications: string[];
  image?: string;
  allowGps: boolean;
  claimed: boolean;
}

export interface IAdmin extends IUser {}

export interface ICustomer extends IUser {
  stripeId: string;
  cards: ICardInfo[];
  tracking: ITracking;
  createdBy?: string;
}

export interface IMember extends ICustomer {
  roles: string[];
  workingEvents: string[];
  payouts: string[];
  conversations: string[];
  events: string[];
  venues: string[];
  services: string[];
  unclaimedUsers: string[];
  drafts: string[];

  bankAccounts: IBankAccount[];

  connectId: string;
  dob: string;
  phone: string;
  address: IAddress;
  buisness?: IBuisness;
  billingAddress?: IAddress;
}

export interface ITracking {
  performers: string[];
  organizers: string[];
  events: string[];
}
