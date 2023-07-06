import {useEffect, useState} from 'react';

import {useSocket, useUser} from '../../providers';
import {useMustBeUserKind} from './useMustUserKind';
import {useAddress} from './useAddress';
import {isEmpty} from '../utils';
import {useStripeFuncs} from '../../hooks';

const initialError = {
  name: false,
  routingNumber: false,
  accountNumber: false,
  type: false,
  currency: false,
  country: false,

  user: false,
  member: false,
  socket: false,
  server: '',
  token: '',
};

export const useAddBank = () => {
  const {socket} = useSocket();
  const {setUser, user} = useUser();
  const {member, isMember} = useMustBeUserKind({});

  // const {createToken} = useStripe();
  const {createBankToken} = useStripeFuncs();

  const [accountNumber, setAccountNumber] = useState('');
  const [routingNumber, setRoutingNumber] = useState('');
  const [currency, setCurrency] = useState('usd');
  const [name, setName] = useState(`${member.firstName} ${member.lastName}`);
  const [type, setType] = useState<'Company' | 'Individual'>('Individual');
  const addressProps = useAddress();
  const {country, setCountry, countryOptions} = addressProps;

  const [error, setError] = useState(initialError);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const currencyOptions = ['usd'];
  const typeOptions: ('Company' | 'Individual')[] = ['Company', 'Individual'];

  useEffect(() => {
    if (!socket) return;

    socket.on('user:bank:add:success', user => {
      setUser(user);
      setLoading(false);
      setSuccess(true);
    });

    socket.on('user:bank:add:fail', msg => {
      failState();
      setError(prev => ({...prev, server: msg}));
    });
  }, []);

  // const createBankToken = async () => {
  //   const {error, token} = await createToken({
  //     accountNumber,
  //     routingNumber,
  //     type: 'BankAccount',
  //     currency,
  //     country,
  //     accountHolderName: name,
  //     accountHolderType: type,
  //   });

  //   if (error) {
  //     console.log('Create Token Error: ' + error.message);
  //     console.log();
  //     setError(prev => ({...prev, token: error.message}));
  //     return failState();
  //   }

  //   if (!token) {
  //     console.log('Token DNE');
  //     console.log();
  //     setError(prev => ({
  //       ...prev,
  //       token: 'Could not proccess at this moment, please try again later',
  //     }));
  //     return failState();
  //   }

  //   return token.id;
  // };

  const submit = () => {
    clear();
    if (loading) return failState();

    setLoading(true);
    setSuccess(false);

    if (!validate()) return failState();

    if (!isMember) return failState();
    if (!socket) return failState();

    (async () => {
      const bankToken = await createBankToken({
        accountNumber,
        routingNumber,
        currency,
        country,
        name,
        type,
      });

      if (!bankToken) return failState();

      const data = {
        userId: member.userId,
        bankToken,
      };

      socket.emit('user:bank:add', data);
    })();
  };

  const validate = () => {
    if (!socket) setError(prev => ({...prev, socket: true}));
    if (!user) setError(prev => ({...prev, user: true}));
    if (!isMember) setError(prev => ({...prev, member: true}));

    if (!socket || !user || !isMember) return false;

    if (isEmpty(name)) setError(prev => ({...prev, name: true}));
    if (isEmpty(routingNumber))
      setError(prev => ({...prev, routingNumber: true}));
    if (isEmpty(accountNumber))
      setError(prev => ({...prev, accountNumber: true}));
    if (isEmpty(type)) setError(prev => ({...prev, type: true}));
    if (isEmpty(currency)) setError(prev => ({...prev, currency: true}));
    if (isEmpty(country)) setError(prev => ({...prev, country: true}));

    if (
      isEmpty(accountNumber) ||
      isEmpty(routingNumber) ||
      isEmpty(currency) ||
      isEmpty(name) ||
      isEmpty(type) ||
      isEmpty(country)
    )
      return false;

    return true;
  };

  const failState = () => {
    setLoading(false);
    setSuccess(false);
  };

  const clear = () => {
    setError(initialError);
  };

  return {
    accountNumber,
    setAccountNumber,
    routingNumber,
    setRoutingNumber,
    currency,
    setCurrency,
    country,
    setCountry,
    countryOptions,
    name,
    setName,
    type,
    typeOptions,
    setType,
    currencyOptions,
    success,
    loading,
    submit,
    error,
  };
};
