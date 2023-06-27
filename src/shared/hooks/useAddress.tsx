import React, {useState} from 'react';
import {IAddress} from '../interfaces';

export const useAddress = (initialAddress?: IAddress) => {
  const [address, setAddress] = useState<IAddress>(
    initialAddress ?? {
      zip: '',
      country: 'US',
      city: '',
      state: '',
      street: '',
    },
  );

  const setZip = (zip: string) => setAddress(prev => ({...prev, zip}));
  const setCountry = (country: string) =>
    setAddress(prev => ({...prev, country}));
  const setCity = (city: string) => setAddress(prev => ({...prev, city}));
  const setState = (state: string) => setAddress(prev => ({...prev, state}));
  const setStreet = (street: string) => setAddress(prev => ({...prev, street}));

  return {
    address,
    ...address,
    setZip,
    setCountry,
    setCity,
    setState,
    setStreet,
  };
};
