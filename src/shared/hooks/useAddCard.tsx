import {useEffect, useState} from 'react';
import {useSocket, useUser} from '../../providers';

type UseAddCardProps = {};

export const useAddCard = () => {
  const {socket} = useSocket();
  const {user} = useUser();

  const [currency, setCurrency] = useState('');
  const [defaultMethod, setDefaultMethod] = useState('');
  const [expiryMonth, setExpiryMonth] = useState('');
  const [expiryYear, setExpiryYear] = useState('');
  const [lastFour, setLastFour] = useState('');
  const [paymentId, setPaymentId] = useState('');
  const [userId, setUserId] = useState('');
  const [brand, setBrand] = useState('');
  const [country, setCountry] = useState('');

  useEffect(() => {
    if (!socket) return;

    socket.on('', user => {});

    socket.on('', msg => {});
  }, [socket]);

  return {
    currency,
    setCurrency,
    defaultMethod,
    setDefaultMethod,
    expiryMonth,
    setExpiryMonth,
    expiryYear,
    setExpiryYear,
    lastFour,
    setLastFour,
    paymentId,
    setPaymentId,
    userId,
    setUserId,
    brand,
    setBrand,
    country,
    setCountry,
  };
};
