import { IAddress } from "../interfaces";

export const toFullAddress = (address: IAddress) => {
  let { country, state, city, street, zip } = address;
  let string = `${street}, ${city} ${state}, ${zip}, ${country}`;

  return string;
};
