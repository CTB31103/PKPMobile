import {ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useEffect} from 'react';

import {useSignUp} from '../hooks';
import {BorderButton} from './buttons';
import {useUser} from '../providers';
import {SignUpError} from './errors';
import {CheckBox, TextInp} from './inputs';
import {Collapsable} from './Collapsable';
import {STYLES, ScreenHeight} from '../Styles';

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

  useEffect(() => {
    successNavigation();
  }, [success]);

  const successNavigation = () => {
    if (!success) return;

    if (member) return toStripeSignUp();

    return toHome();
  };

  return (
    <View style={[STYLES.flexCol]}>
      <View
        style={[
          {
            height: ScreenHeight / 64,
          },
        ]}
      />
      <SignUpError error={error} />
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
