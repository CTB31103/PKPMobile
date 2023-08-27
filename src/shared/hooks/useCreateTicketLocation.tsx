import {useState} from 'react';
import {UseAddressValue, useAddress} from './useAddress';
import {useLoadSuccess} from './useLoadSuccess';
import {useUser} from '../../providers';
import {useSocketCall} from './useSocketCall';
import {IAddress, IUser} from '../interfaces';
import {isEmpty} from '../utils';

const initialError = {
  name: false,
  maxPrice: false,
  minPrice: false,
  address: false,

  socket: false,
  user: false,
  server: '',
};

type UseCreateTicketLocationError = typeof initialError;

type UseCreateTicketLocationProps = {
  receiveNewId: (venueId: string) => void;
};

export type UseCreateTicketLocationValue = {
  name: string;
  setName: (val: string) => void;
  maxPrice: number;
  setMaxPrice: (val: number) => void;
  minPrice: number;
  setMinPrice: (val: number) => void;
  addressProps: UseAddressValue;

  submit: () => void;
  submitWithProps: (rawData: {
    venueId?: string | undefined;
    from?: string | undefined;
    address: IAddress;
    name: string;
    minPrice: number;
    maxPrice: number;
  }) => void;
  loading: boolean;
  success: boolean;

  error: UseCreateTicketLocationError;
  generateError: (val: keyof UseCreateTicketLocationError) => string;
};

export const useCreateTicketLocation = (
  props?: UseCreateTicketLocationProps,
): UseCreateTicketLocationValue => {
  const {user, setUser} = useUser();

  const setSocketCall = useSocketCall();

  const [name, setName] = useState('');
  const addressProps = useAddress();
  const [maxPrice, setMaxPrice] = useState(0);
  const [minPrice, setMinPrice] = useState(0);

  const [loading, success, clear, load, successCall] = useLoadSuccess();
  const [error, setError] = useState(initialError);

  const submit = () => {
    setError(initialError);

    if (!isValid(false)) return;

    submitWithProps({
      address: addressProps.address,
      name,
      minPrice,
      maxPrice,
    });
  };

  const submitWithProps = (rawData: {
    venueId?: string;
    from?: string;
    address: IAddress;
    name: string;
    minPrice: number;
    maxPrice: number;
  }) => {
    clear();

    if (!user) return badCall(prev => ({...prev, user: true}));

    if (!isValid(true)) return;

    const socketSuccess = (member: IUser, createdVenueId: string) => {
      setUser(member);
      successCall();
      props?.receiveNewId && props.receiveNewId(createdVenueId);
    };

    const socketFail = (err: string) => {
      console.log(`Err: ${err}`);
      clear();
    };

    const data = {
      userId: user.userId,
      ...rawData,
    };

    load();

    setSocketCall(`venues:create:ticket`, data, socketSuccess, socketFail);
  };

  const isValid = (onlyMinMax: boolean) => {
    if (!onlyMinMax && isEmpty(name))
      return badCall(prev => ({...prev, name: true}));
    if (!onlyMinMax && !addressProps.isValid())
      return badCall(prev => ({...prev, address: true}));
    if (minPrice < 0) return badCall(prev => ({...prev, minPrice: true}));
    if (maxPrice < 0) return badCall(prev => ({...prev, maxPrice: true}));

    return true;
  };

  const badCall = (cb: (prev: typeof initialError) => typeof initialError) => {
    setError(cb);
    return false;
  };

  const generateError = (key: keyof typeof initialError) => {
    if (key === 'name') return 'Missing Venue Name';
    if (key === 'address') return 'Missing Venue Address';
    if (key === 'maxPrice') return 'Max Price cannot be negative';
    if (key === 'minPrice') return 'Min Price cannot be negative';

    if (key === 'user') return 'Must be logged in to continue';
    if (key === 'socket') return 'Internal Error';

    return '';
  };

  return {
    name,
    setName,
    maxPrice,
    setMaxPrice,
    minPrice,
    setMinPrice,
    addressProps,

    submit,
    submitWithProps,
    loading,
    success,

    error,
    generateError,
  };
};
