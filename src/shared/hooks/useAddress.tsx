import React, {useState} from 'react';
import {IAddress} from '../interfaces';

export const useAddress = (initialAddress?: IAddress) => {
  const [address, setAddress] = useState<IAddress>(
    initialAddress ?? {
      zip: '14228',
      country: 'US',
      city: 'Buffalo',
      state: 'New York',
      street: '65 Marine Dr',
    },
  );

  const setZip = (zip: string) => setAddress(prev => ({...prev, zip}));
  const setCountry = (country: string) =>
    setAddress(prev => ({...prev, country}));
  const setCity = (city: string) => setAddress(prev => ({...prev, city}));
  const setState = (state: string) => setAddress(prev => ({...prev, state}));
  const setStreet = (street: string) => setAddress(prev => ({...prev, street}));

  const isValid = () => {
    if (address.country.length == 0) return false;
    if (address.state.length == 0) return false;
    if (address.city.length == 0) return false;
    if (address.street.length == 0) return false;
    if (address.zip.length == 0) return false;
    return true;
  };

  return {
    address,
    ...address,
    setZip,
    setCountry,
    setCity,
    setState,
    setStreet,
    isValid,
    setAddress,
  };
};
