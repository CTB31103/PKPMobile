import {useEffect, useState} from 'react';
import {useSocket} from '../../providers';
import {initStripe} from '@stripe/stripe-react-native';

export const useStripeKey = () => {
  const {socket} = useSocket();

  const [stripeKey, setStripeKey] = useState('');

  const [ran, setRan] = useState(false);

  // useEffect(() => {
  //   initStripe({
  //     publishableKey:
  //       'sk_test_51JN4VlKBUS33VMgrThKX3JebQeCsxlYzDt5aS0rrEJ2ZQjFUvXLnZCpfSQDXYbpKkXnHil1ojKgS3eGhv7Kbhg3k00qF9ZAF4l',
  //     merchantIdentifier: 'org.reactjs.native.example.pkp-mobile',
  //   });
  // }, []);

  useEffect(() => {
    if (ran) return;
    if (!socket) return;
    getStripeKey();
    setRan(true);
  }, [socket]);

  useEffect(() => {
    if (!socket) return;

    socket.on('keys:stripe:success', key => {
      setStripeKey(key);
    });

    socket.on('', () => {});
  }, [socket]);

  const getStripeKey = () => {
    if (!socket) return;
    socket.emit('keys:stripe');
  };

  return stripeKey;
};
