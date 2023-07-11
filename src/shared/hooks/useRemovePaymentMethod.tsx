import {PaymentKind} from '../../interfaces';
import {useSocket, useUser} from '../../providers';
import {useEffect, useRef, useState} from 'react';

const initialError = {
  server: '',
  socket: false,
  user: false,
};

export const useRemovePaymentMethod = () => {
  const {socket} = useSocket();
  const {user, setUser} = useUser();

  const [error, setError] = useState(initialError);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState<string | null>(null);

  useEffect(() => {
    if (!socket) return;

    socket.on('user:card:remove:success', user => {
      setUser(user);
      setSuccess(true);
      setLoading(null);
    });
    socket.on('user:card:remove:fail', msg => {
      setError(prev => ({...prev, server: msg}));
      setLoading(null);
    });

    socket.on('user:bank:remove:success', user => {
      setUser(user);
      setSuccess(true);
      setLoading(null);
    });
    socket.on('user:bank:remove:fail', msg => {
      setError(prev => ({...prev, server: msg}));
      setLoading(null);
    });
  }, [socket]);

  const removePaymentMethod = (paymentId: string, type: PaymentKind) => {
    if (loading) return;

    if (!socket) return setError(prev => ({...prev, socket: true}));

    if (!user) return setError(prev => ({...prev, user: true}));

    setSuccess(false);
    setLoading(paymentId);

    let route = 'user:';

    const data = {
      paymentId,
      userId: user.userId,
    };

    if (type === PaymentKind.Card) route += 'card';

    if (type === PaymentKind.Bank) route += 'bank';

    route += ':remove';

    console.log(route);
    console.log(data);
    console.log();

    socket.emit(route, data);
  };

  return {
    removePaymentMethod,
    error,
    success,
    loading,
  };
};
