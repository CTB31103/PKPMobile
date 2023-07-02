import {Text, View} from 'react-native';
import {CardInfoInput, TextInp} from './inputs';
import {useAddCard} from '../hooks';
import {ScreenHeight} from '../Styles';

export const AddCardForm = () => {
  const {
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
  } = useAddCard();

  return (
    <View>
      <CardInfoInput />
      <TextInp placeHolder="Currency" text={currency} setText={setCurrency} />
      <TextInp placeHolder="Country" text={country} setText={setCountry} />
      <TextInp
        placeHolder="DefaultMethod"
        text={defaultMethod}
        setText={setDefaultMethod}
      />
      <TextInp
        placeHolder="ExpiryMonth"
        text={expiryMonth}
        setText={setExpiryMonth}
      />
      <TextInp
        placeHolder="ExpiryYear"
        text={expiryYear}
        setText={setExpiryYear}
      />
      <TextInp placeHolder="LastFour" text={lastFour} setText={setLastFour} />
      <TextInp
        placeHolder="PaymentId"
        text={paymentId}
        setText={setPaymentId}
      />
      <TextInp placeHolder="UserId" text={userId} setText={setUserId} />
      <TextInp placeHolder="Brand" text={brand} setText={setBrand} />
      <View
        style={[
          {
            height: ScreenHeight / 4,
          },
        ]}
      />
    </View>
  );
};
