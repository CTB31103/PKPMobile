export interface ILocation {
  country: string;
  zip: string;
  state: string;
  city: string;
}

export interface IAddress extends ILocation {
  street: string;
  lat?: number;
  lng?: number;
}
