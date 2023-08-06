import { MyImage } from "./myImage";

export enum ServiceKind {
  UserService = "UserService",
}

export type ServiceType = "Food" | "Apparel" | "Other";

export const ALL_SERVICE_TYPES: ServiceType[] = ["Food", "Apparel", "Other"];

export interface IService {
  serviceKind: ServiceKind;
  serviceType: ServiceType;
  serviceId: string;
  hostId: string;

  title: string;
  desc: string;

  coverImage?: string;
  images?: MyImage[];
}
