import {useEffect, useState} from 'react';
import {useSocket} from '../../providers';
import {initStripe} from '@stripe/stripe-react-native';

export const useStripeKey = () => {
  const {socket} = useSocket();

  // const [stripeKey, setStripeKey] = useState('');

  const [ran, setRan] = useState(false);

  // useEffect(() => {
  //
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
      init(key);
    });

    socket.on('', () => {});
  }, [socket]);

  const getStripeKey = () => {
    if (!socket) return;
    socket.emit('keys:stripe');
  };

  const init = (key: string) => {
    (async () => {
      await initStripe({
        publishableKey: key,
        merchantIdentifier: 'org.reactjs.native.example.pkp-mobile',
      });
      console.log('Stripe Initialized');
      console.log();
    })();
  };

  // return stripeKey;
};
