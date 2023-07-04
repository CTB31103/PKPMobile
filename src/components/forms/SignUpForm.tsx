import {ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useCallback, useEffect} from 'react';

import {
  SignUpErrorType,
  useErrorMessage,
  useSignUp,
  useSuccess,
  useToast,
  useRunAfter,
} from '../../hooks';
import {BorderButton} from '../buttons';
import {useUser} from '../../providers';
import {CheckBox, TextInp} from '../inputs';
import {Collapsable} from '../Collapsable';
import {STYLES, ScreenHeight} from '../../Styles';

type SignUpFormProps = {
  toLogin: () => void;
  toStripeSignUp: () => void;
  toHome: () => void;
};

export function SignUpForm({toLogin, toStripeSignUp, toHome}: SignUpFormProps) {
  const {
    email,
    setEmail,
    userName,
    setUserName,
    firstName,
    setFirstName,
    lastName,
    setLastName,
    password,
    setPassword,
    rePassword,
    setRePassword,
    member,
    toggleMember,

    dob,
    setDob,
    phone,
    setPhone,
    country,
    setCountry,
    state,
    setState,
    street,
    setStreet,
    zip,
    setZip,
    city,
    setCity,
    submit,
    success,
    error,
  } = useSignUp();
  const {user} = useUser();
  const {successMessage, hide} = useToast();

  useErrorMessage<SignUpErrorType>({
    error,
    generateMessage: key => {
      if (key === 'email') return 'Missing Email';
      if (key === 'userName') return 'Missing Username';
      if (key === 'firstName') return 'Missing First Name';
      if (key === 'lastName') return 'Missing Last Name';
      if (key === 'password') return 'Missing Password';
      if (key === 'rePassword') return 'Missing Repeat Password';

      if (key === 'country') return 'Missing Country';
      if (key === 'state') return 'Missing State';
      if (key === 'city') return 'Missing City';
      if (key === 'street') return 'Missing Street';
      if (key === 'zip') return 'Missing Zip';

      if (key === 'dob') return 'Missing D.O.B';
      if (key === 'phone') return 'Missing Phone Number';
      if (key === 'pwdMatch') return 'Passwords must Match';

      if (key === 'socket') return 'Connection Error';

      return '';
    },
  });

  const stripeToast = () => {
    successMessage({
      title: 'Awesome',
      subTitle: 'A few more things before we continue',
      props: {
        icon: {
          name: 'user',
          hidden: false,
        },
      },
      duration: 1500,
    });
  };

  const welcomeToast = () => {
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
  };

  const stripeRunAfter = useRunAfter(() => toStripeSignUp(), stripeToast);
  const homeRunAfter = useRunAfter(() => toHome(), welcomeToast);

  const onSuccess = useCallback(() => {
    if (!success) return;

    hide();

    if (member) return stripeRunAfter();

    homeRunAfter();
  }, [member, success]);

  useSuccess(success, onSuccess, [member]);

  return (
    <View style={[STYLES.flexCol]}>
      <View
        style={[
          {
            height: ScreenHeight / 64,
          },
        ]}
      />
      <CheckBox
        value={member}
        onPress={toggleMember}
        placeHolder="Register as Member"
      />
      <TextInp
        disableCapLock
        text={email}
        setText={setEmail}
        placeHolder="Email"
      />
      <TextInp
        disableCapLock
        text={userName}
        setText={setUserName}
        placeHolder="UserName"
      />
      <TextInp
        text={firstName}
        setText={setFirstName}
        placeHolder="First Name"
      />
      <TextInp text={lastName} setText={setLastName} placeHolder="Last Name" />

      <Collapsable open={member}>
        <TextInp placeHolder="D.O.B(xx/xx/xxxx)" text={dob} setText={setDob} />
        <TextInp placeHolder="Phone Number" text={phone} setText={setPhone} />
        <TextInp placeHolder="Country" text={country} setText={setCountry} />
        <TextInp placeHolder="State" text={state} setText={setState} />
        <TextInp placeHolder="City" text={city} setText={setCity} />
        <TextInp placeHolder="Street" text={street} setText={setStreet} />
        <TextInp placeHolder="Zip" text={zip} setText={setZip} />
      </Collapsable>

      <TextInp
        secure
        disableCapLock
        text={password}
        setText={setPassword}
        placeHolder="Password"
      />
      <TextInp
        secure
        disableCapLock
        text={rePassword}
        setText={setRePassword}
        placeHolder="Repeat Password"
      />

      <BorderButton text={member ? 'Continue' : 'Sign Up'} onPress={submit} />
      <View style={[STYLES.center]}>
        <Text style={[STYLES.fs1, STYLES.colorSecondary]}>Or</Text>
      </View>
      <BorderButton
        colors={{
          active: {
            background: 'white',
            text: 'primary',
          },
        }}
        text={'Login'}
        onPress={toLogin}
      />

      <View
        style={[
          {
            height: ScreenHeight / 16,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
