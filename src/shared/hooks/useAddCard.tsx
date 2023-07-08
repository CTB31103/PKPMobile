import {useEffect, useState} from 'react';
import {useSocket, useUser} from '../../providers';
// import {
//   BillingDetails,
//   useConfirmSetupIntent,
//   useStripe,
//   CardFieldInput,
// } from '@stripe/stripe-react-native';
import {isEmpty, stringify} from '../utils';
import {IAddress, ICardDetails, IMember, UserKind} from '../interfaces';
import {useAddress} from './useAddress';
import {useStripeFuncs} from '../../hooks';

const initialError = {
  clientSecret: false,
  currency: false,
  name: false,
  cardDetails: false,

  country: false,
  state: false,
  city: false,
  zip: false,
  street: false,

  user: false,
  socket: false,
  server: '',
  paymentMethod: '',
  setupIntent: '',
};

type UseAddCardProps = {};

export const useAddCard = () => {
  const {socket} = useSocket();
  const {user, setUser} = useUser();
  const isMember = user?.userKind === UserKind.Member;
  const member = user as IMember;

  const {addCard} = useStripeFuncs();

  // const {createPaymentMethod} = useStripe();
  // const {confirmSetupIntent} = useConfirmSetupIntent();

  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [currency, setCurrency] = useState('usd');
  const [name, setName] = useState(`${user?.firstName} ${user?.lastName}`);
  const [defaultMethod, setDefaultMethod] = useState(true);
  const [addressFill, setAddressFill] = useState<'Main' | 'Billing' | 'New'>(
    'New',
  );
  const [cardDetails, setCardDetails] = useState<ICardDetails | null>(null);
  const addressProps = useAddress();
  const [error, setError] = useState(initialError);

  const currencyOptions = ['usd'];

  useEffect(() => {
    if (clientSecret) return;
    init();
  }, []);

  useEffect(() => {
    if (!socket) return;

    socket.on('user:card:setup:success', clientSecret => {
      setClientSecret(clientSecret);
    });

    socket.on('user:card:setup:fail', msg => {
      console.log('Secret Error: ' + msg);
      setError(prev => ({...prev, server: msg}));
      setClientSecret(null);
    });

    socket.on('user:card:add:success', user => {
      setUser(user);
      setLoading(false);
      setSuccess(true);
    });

    socket.on('user:card:add:fail', msg => {
      console.log('Add Card To User Error: ' + msg);
      setError(prev => ({...prev, server: msg}));
      setLoading(false);
      setSuccess(false);
    });
  }, [socket]);

  const init = () => {
    if (!socket) return;
    if (!user) return;
    // if (loading) return;

    // setLoading(true);
    const data = {userId: user.userId};
    socket.emit('user:card:setup', data);
    console.log('Setup Key Request');
    console.log();
  };

  const submit = () => {
    if (loading) return;
    if (!clientSecret) return setError(prev => ({...prev, clientSecret: true}));
    if (!user) return setError(prev => ({...prev, user: true}));
    setLoading(true);
    setSuccess(false);

    if (!validate()) return setLoading(false);

    let choosenAddress: IAddress = chooseAddressFromFill();

    // let billingDetails: BillingDetails = {
    //   email: user.email,
    //   name,
    //   phone: isMember ? member.phone : undefined,
    //   address: {
    //     country: choosenAddress.country,
    //     city: choosenAddress.city,
    //     state: choosenAddress.state,
    //     line1: choosenAddress.street,
    //     postalCode: choosenAddress.zip,
    //   },
    // };

    let callBack = async () => {
      // const {error: methodError, paymentMethod} = await createPaymentMethod(
      //   {
      //     paymentMethodType: 'Card',
      //     paymentMethodData: {
      //       billingDetails,
      //     },
      //   },
      //   {
      //     setupFutureUsage: 'OnSession',
      //   },
      // );

      // if (methodError) {
      //   console.log('Create Method Error: ' + methodError.message);
      //   console.log(stringify(methodError));
      //   console.log();

      //   return;
      // }

      // if (!paymentMethod) {
      //   console.log('Create Method Error: Payment Method DNE');
      //   // console.log(stringify(methodError));
      //   console.log();
      //   setError(prev => ({
      //     ...prev,
      //     paymentMethod: 'Something went Wrong Adding your card',
      //   }));
      //   setLoading(false);
      //   return;
      // }

      // const {error: setupError, setupIntent} = await confirmSetupIntent(
      //   clientSecret,
      //   {
      //     paymentMethodType: 'Card',
      //     paymentMethodData: {
      //       billingDetails,
      //       paymentMethodId: paymentMethod.id,
      //     },
      //   },
      //   {
      //     setupFutureUsage: 'OnSession',
      //   },
      // );

      // if (setupError) {
      //   console.log('Confirm Setup Error: ' + setupError.message);
      //   console.log(stringify(setupError));
      //   console.log();

      //   return;
      // }

      const paymentMethodId = await addCard(
        {
          address: choosenAddress,
          clientSecret,
          email: user.email,
          name,
          phone: isMember ? member.phone : undefined,
        },
        (paymentError, setupError) => {
          if (paymentError) {
            setError(prev => ({...prev, paymentMethod: paymentError}));
            setLoading(false);
            return;
          }

          if (setupError) {
            setError(prev => ({...prev, setupIntent: setupError}));
            setLoading(false);
            return;
          }
        },
      );

      if (!paymentMethodId) return setLoading(false);
      // console.log(stringify(setupIntent));
      // console.log(stringify(paymentMethod));

      addCardToUser(paymentMethodId);
      // setLoading(false);
    };

    callBack();
  };

  const validate = () => {
    clear();

    console.log(
      stringify({
        clientSecret,
        currency,
        name,
        cardDetails,
        country: addressProps.country,
        state: addressProps.state,
        city: addressProps.city,
        zip: addressProps.zip,
        street: addressProps.street,
      }),
    );

    console.log(isEmpty(name));

    if (!socket) setError(prev => ({...prev, socket: true}));
    if (!clientSecret) setError(prev => ({...prev, clientSecret: true}));
    if (!user) setError(prev => ({...prev, user: true}));

    if (!clientSecret) return false;
    if (!user) return false;
    if (!socket) return false;

    if (isEmpty(name)) setError(prev => ({...prev, name: true}));
    if (isEmpty(name)) return false;

    if (isEmpty(currency)) setError(prev => ({...prev, currency: true}));
    if (isEmpty(currency)) return false;

    if (!cardDetails || !cardDetails.complete)
      setError(prev => ({...prev, cardDetails: true}));
    if (!cardDetails || !cardDetails.complete) return false;

    if (addressFill === 'New') {
      if (isEmpty(addressProps.country))
        setError(prev => ({...prev, country: true}));
      if (isEmpty(addressProps.country)) return false;

      if (isEmpty(addressProps.city)) setError(prev => ({...prev, city: true}));
      if (isEmpty(addressProps.city)) return false;

      if (isEmpty(addressProps.state))
        setError(prev => ({...prev, state: true}));
      if (isEmpty(addressProps.state)) return false;

      if (isEmpty(addressProps.street))
        setError(prev => ({...prev, street: true}));
      if (isEmpty(addressProps.street)) return false;

      if (isEmpty(addressProps.zip)) setError(prev => ({...prev, zip: true}));
      if (isEmpty(addressProps.zip)) return false;
    }

    return true;
  };

  const clear = () => {
    setError(initialError);
  };

  const chooseAddressFromFill = () => {
    // Logic Could need some reworking
    // Error Messages still need implementation

    if (!user || !isMember || addressFill === 'New')
      return addressProps.address;
    if (addressFill === 'Main') return member.address;
    if (addressFill === 'Billing' && member.billingAddress)
      return member.billingAddress;
    return addressProps.address;
  };

  const addCardToUser = (paymentId: string) => {
    if (!user) return;
    if (!socket) return;
    if (!cardDetails) return;
    let choosenAddress: IAddress = chooseAddressFromFill();
    const data = {
      name,
      currency,
      defaultMethod,
      // expiryMonth: cardDetails.expiryMonth,
      // expiryYear: cardDetails.expiryYear,
      // lastFour: cardDetails.last4,
      // brand: cardDetails.brand,
      country: choosenAddress.country,
      paymentId,
      userId: user.userId,
    };
    socket.emit('user:card:add', data);
  };

  return {
    loading,
    success,
    error,
    currency,
    setCurrency,
    name,
    setName,
    addressFill,
    setAddressFill,
    defaultMethod,
    setDefaultMethod,
    setCardDetails,
    addressProps,
    submit,
    currencyOptions,
  };
};
