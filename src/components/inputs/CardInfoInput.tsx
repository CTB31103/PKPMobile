import {Text, View} from 'react-native';

import {
  CardField,
  CardFieldInput,
  CardForm,
  CardFormView,
} from '@stripe/stripe-react-native';
import {STYLES} from '../../Styles';
import {colorFormatter, stringify} from '../../utils';
import {useOpen, useStripeKey} from '../../hooks';
import {useEffect, useState} from 'react';

type CardInfoInputProps = {
  setCardDetails?: (card: CardFieldInput.Details) => void;
};

// let index = 0;

export const CardInfoInput = ({setCardDetails}: CardInfoInputProps) => {
  const {isOpen, open, close} = useOpen();

  // useStripeKey();

  // const onFocus = () => {
  //   ();
  //   // console.log(props);
  // };
  // const onBlur = () => {
  //   ();
  // };

  // useEffect(() => {
  //   console.log('Card Input Mount ' + index);
  //   // console.log(stringify(cardDetails));
  //   return () => {
  //     console.log('Card Input Unmount ' + index);
  //     console.log();
  //     index++;
  //   };
  // });

  const textColor = colorFormatter(isOpen ? 'primary' : 'secondary');

  return (
    <View
      style={[
        STYLES.mv10,
        {
          minHeight: STYLES.fs2.fontSize * 3.25,
        },
      ]}>
      <Text style={[STYLES.fs1, STYLES.colorSecondary, {paddingLeft: 5}]}>
        Credit/Debit Info
      </Text>
      <CardField
        postalCodeEnabled={false}
        onCardChange={setCardDetails}
        onFocus={open}
        onBlur={close}
        style={[STYLES.flex]}
        cardStyle={{
          textColor: textColor,
          fontSize: STYLES.fs2.fontSize,
          borderColor: textColor,
          borderRadius: 10,
          borderWidth: 2,
          placeholderColor: textColor,
        }}
      />
    </View>
  );
};
