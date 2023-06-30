import React, {useEffect, useState} from 'react';
import {useAddress} from './useAddress';
import {BuisnessType, IUser} from '../interfaces';
import {useSocket} from '../../providers/SocketProvider';
import {useUser} from '../../providers/UserProvider';

const initialError = {
  buisnessType: false,
  ssn: false,

  ein: false,
  name: false,
  email: false,
  phone: false,
  url: false,

  country: false,
  state: false,
  city: false,
  zip: false,
  street: false,

  socket: false,
  user: false,
  server: '',
};

export type StripeSignUpErrorType = typeof initialError;

export const useStripeSignUp = () => {
  const {socket} = useSocket();
  const {user, setUser} = useUser();
  const [success, setSuccess] = useState(false);
  const [buisnessType, setBuisnessType] = useState<BuisnessType>('individual');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [url, setUrl] = useState('');
  const [ssn, setSsn] = useState('');
  const [ein, setEin] = useState('');
  const addressProps = useAddress();
  const [error, setError] = useState(initialError);

  useEffect(() => {
    clearError();
  }, [
    buisnessType,
    name,
    email,
    phone,
    url,
    ssn,
    ein,
    addressProps.country,
    addressProps.state,
    addressProps.city,
    addressProps.zip,
    addressProps.street,
  ]);

  useEffect(() => {
    if (!socket) return;

    socket.on('user:signup:stripe:success', (_user: IUser) => {
      console.log(JSON.stringify(_user, null, 2));
      setUser(_user);
      setSuccess(true);
    });

    socket.on('user:signup:stripe:fail', msg => {
      setError(prev => ({...prev, server: msg}));
    });
  }, [socket]);

  const submit = () => {
    if (!validate()) return;
    if (!socket || !user) return;

    const data = {
      buisnessType,
      ssn,
      name,
      email,
      phone,
      url,
      taxId: ein,
      address: addressProps.address,
      userId: user.userId,
    };

    socket.emit('user:signup:stripe', data);
  };

  const validate = () => {
    if (buisnessType.length == 0)
      setError(prev => ({...prev, buisnessType: true}));
    if (ssn.length !== 4) setError(prev => ({...prev, ssn: true}));

    if (!socket) setError(prev => ({...prev, socket: true}));
    if (!user) setError(prev => ({...prev, user: true}));

    if (buisnessType !== 'individual') {
      if (ein.length == 0) setError(prev => ({...prev, ein: true}));
      if (name.length == 0) setError(prev => ({...prev, name: true}));
      if (email.length == 0) setError(prev => ({...prev, email: true}));
      if (phone.length == 0) setError(prev => ({...prev, phone: true}));
      if (url.length == 0) setError(prev => ({...prev, url: true}));

      if (addressProps.country.length == 0)
        setError(prev => ({...prev, country: true}));
      if (addressProps.state.length == 0)
        setError(prev => ({...prev, state: true}));
      if (addressProps.city.length == 0)
        setError(prev => ({...prev, city: true}));
      if (addressProps.zip.length == 0)
        setError(prev => ({...prev, zip: true}));
      if (addressProps.street.length == 0)
        setError(prev => ({...prev, street: true}));
    }

    if (buisnessType.length == 0 || ssn.length == 0 || !socket) return false;

    if (buisnessType !== 'individual') {
      if (
        name.length == 0 ||
        email.length == 0 ||
        phone.length == 0 ||
        ein.length == 0 ||
        addressProps.country.length == 0 ||
        addressProps.state.length == 0 ||
        addressProps.city.length == 0 ||
        addressProps.zip.length == 0 ||
        addressProps.street.length == 0
      )
        return false;
    }

    return true;
  };

  const clearError = () => {
    setError(initialError);
  };

  return {
    buisnessType,
    setBuisnessType,
    name,
    setName,
    email,
    setEmail,
    phone,
    setPhone,
    url,
    setUrl,
    ssn,
    setSsn,
    ein,
    setEin,
    ...addressProps,
    error,
    submit,
    success,
  };
};
