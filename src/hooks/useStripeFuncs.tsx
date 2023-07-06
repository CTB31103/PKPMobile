import {
  BillingDetails,
  CreateTokenError,
  StripeError,
  initStripe,
  useConfirmSetupIntent,
  useStripe,
} from '@stripe/stripe-react-native';
// import {BankAcccountHolderType} from '@stripe/stripe-react-native/lib/typescript/src/types/Token';
// import { stringify } from '../utils';
import {IAddress} from '../interfaces';
import {useEffect} from 'react';

export type CreateBankTokenParams = {
  accountNumber: string;
  routingNumber: string;
  currency: string;
  country: string;
  name: string;
  type: 'Company' | 'Individual';
};

export type CreateBankTokenErrorCallBack = (error: string | undefined) => void;

export type AddCardParams = {
  address: IAddress;
  phone?: string;
  name: string;
  email: string;
  clientSecret: string;
};

export type AddCardParamsErrorCallBack = (
  paymentMethodError: string | undefined,
  setupError: string | undefined,
) => void;

export const useStripeFuncs = (key?: string) => {
  const {createToken, createPaymentMethod} = useStripe();
  const {confirmSetupIntent} = useConfirmSetupIntent();

  useEffect(() => {
    if (!key) return;

    (async () => {
      await initStripe({
        publishableKey: key,
        merchantIdentifier: 'org.reactjs.native.example.pkp-mobile',
      });
      console.log('Stripe Initialized');
      console.log();
    })();
  }, [key]);

  const createBankToken = async (
    {
      accountNumber,
      routingNumber,
      currency,
      country,
      name,
      type,
    }: CreateBankTokenParams,
    errCb?: CreateBankTokenErrorCallBack,
  ) => {
    const {error, token} = await createToken({
      accountNumber,
      routingNumber,
      type: 'BankAccount',
      currency,
      country,
      accountHolderName: name,
      accountHolderType: type,
    });

    if (error || !token) {
      console.log('Create Token Error: ' + error.message);
      console.log();
      return errCb ? errCb(error.message) : undefined;
    }

    return token.id;
  };

  const addCard = async (
    {address, phone, name, email, clientSecret}: AddCardParams,
    errorCb?: AddCardParamsErrorCallBack,
  ) => {
    let billingDetails: BillingDetails = {
      email,
      name,
      phone: phone,
      address: {
        country: address.country,
        city: address.city,
        state: address.state,
        line1: address.street,
        postalCode: address.zip,
      },
    };

    const {error: methodError, paymentMethod} = await createPaymentMethod(
      {
        paymentMethodType: 'Card',
        paymentMethodData: {
          billingDetails,
          // country: address.country,
        },
      },
      {
        setupFutureUsage: 'OnSession',
      },
    );

    if (methodError) {
      // console.log('Create Method Error: ' + methodError.message);
      // console.log(stringify(methodError));
      // console.log();

      return errorCb ? errorCb(methodError.message, undefined) : undefined;
    }

    if (!paymentMethod) {
      // console.log('Create Method Error: Payment Method DNE');
      // // console.log(stringify(methodError));
      // console.log();
      return errorCb
        ? errorCb('Something went Wrong Adding your card', undefined)
        : undefined;
    }

    const {error: setupError, setupIntent} = await confirmSetupIntent(
      clientSecret,
      {
        paymentMethodType: 'Card',
        paymentMethodData: {
          billingDetails,
          paymentMethodId: paymentMethod.id,
        },
      },
      {
        setupFutureUsage: 'OnSession',
      },
    );

    if (setupError) {
      // console.log('Confirm Setup Error: ' + setupError.message);
      // console.log(stringify(setupError));
      // console.log();
      return errorCb ? errorCb(undefined, setupError.message) : undefined;
    }

    return paymentMethod.id;
  };

  return {
    createBankToken,
    addCard,
  };
};
