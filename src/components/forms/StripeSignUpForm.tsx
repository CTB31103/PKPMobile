import {StyleSheet, Text, View} from 'react-native';
import React, {useCallback, useEffect} from 'react';

import {OptionInput, TextInp} from '../inputs';
import {
  StripeSignUpErrorType,
  useErrorMessage,
  useStripeSignUp,
  useSuccess,
  useToast,
} from '../../hooks';
import {BuisnessType} from '../../interfaces';
import {capitalizeWords} from '../../utils';
import {Collapsable} from '../Collapsable';
import {ScreenHeight} from '../../Styles';
import {StripeSignUpError} from '../errors';
import {BorderButton} from '../buttons';
import {useUser} from '../../providers';
import {useFocusEffect} from '@react-navigation/core';

type StripeSignUpFormProps = {
  toProfile: () => void;
};

export const StripeSignUpForm = ({toProfile}: StripeSignUpFormProps) => {
  const {
    email,
    buisnessType,
    url,
    name,
    country,
    city,
    street,
    state,
    zip,
    ein,
    phone,
    ssn,
    error,
    success,

    setEmail,
    setBuisnessType,
    setUrl,
    setName,
    setCountry,
    setCity,
    setStreet,
    setState,
    setZip,
    setEin,
    setPhone,
    setSsn,
    submit,
  } = useStripeSignUp();
  const {user} = useUser();
  const {successMessage} = useToast();

  // useEffect(() => {
  //   initialToast();
  // }, []);

  // useRunOnce(() => {
  //   console.log('Success Message');

  // });

  // useEffect(
  //   // useCallback(
  // ,
  //   [],
  //   // , []),
  // );
  useErrorMessage<StripeSignUpErrorType>({
    error,
    generateMessage: key => {
      if (key === 'buisnessType') return 'Missing Valid Buisness Type';
      if (key === 'ssn') return 'Missing SSN';

      if (key === 'ein') return 'Missing Buisness Tax Id';
      if (key === 'name') return 'Missing Buisness Name';
      if (key === 'email') return 'Missing Buisness Email';
      if (key === 'phone') return 'Missing Buisness Phone Number';
      if (key === 'url') return 'Missing Buisness Website Link';

      if (key === 'country') return 'Missing Buisness Country';
      if (key === 'state') return 'Missing Buisness State';
      if (key === 'city') return 'Missing Buisness City';
      if (key === 'street') return 'Missing Buisness Street';
      if (key === 'zip') return 'Missing Buisness Zip';

      if (key === 'user') return 'Initial Signup Info Missing';

      if (key === 'socket') return 'Connection Error';

      return '';
    },
  });

  useSuccess(success, () => {
    if (!success) return;

    successMessage({
      title: `Success`,
      subTitle: `Welcome ${user?.firstName} ${user?.lastName}`,
      props: {
        icon: {
          name: 'user',
          hidden: false,
        },
      },
    });

    return toProfile();
  });

  const extendedForm = buisnessType !== 'individual';

  const buisnessOptions: BuisnessType[] = [
    'individual',
    'company',
    'government_entity',
    'non_profit',
  ];
  return (
    <View>
      <View
        style={[
          {
            height: ScreenHeight / 64,
          },
        ]}
      />
      <OptionInput
        placeHolder="Buisness Type"
        value={buisnessType}
        setValue={val => setBuisnessType(val as BuisnessType)}
        options={buisnessOptions.map(val => ({
          key: val,
          value: val,
          text: capitalizeWords(val.replace('_', ' ')),
        }))}
      />
      <TextInp text={ssn} setText={setSsn} placeHolder="SSN/Tax Id" />

      <Collapsable open={extendedForm}>
        <TextInp text={ein} setText={setEin} placeHolder="Buisness Tax Id" />
        <TextInp text={name} setText={setName} placeHolder="Buisness Name" />
        <TextInp text={email} setText={setEmail} placeHolder="Buisness Email" />
        <TextInp text={phone} setText={setPhone} placeHolder="Buisness Phone" />
        <TextInp text={url} setText={setUrl} placeHolder="Buisness Website" />
        <TextInp
          text={country}
          setText={setCountry}
          placeHolder="Buisness Country"
        />
        <TextInp text={state} setText={setState} placeHolder="Buisness State" />
        <TextInp text={city} setText={setCity} placeHolder="Buisness City" />
        <TextInp
          text={street}
          setText={setStreet}
          placeHolder="Buisness Street"
        />
        <TextInp text={zip} setText={setZip} placeHolder="Buisness Zip" />
      </Collapsable>
      <BorderButton text={'Sign Up'} onPress={submit} />
      {extendedForm ? (
        <View
          style={[
            {
              height: ScreenHeight / 16,
            },
          ]}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({});
