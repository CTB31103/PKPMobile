import {StyleSheet, Text, View} from 'react-native';
import React, {useEffect} from 'react';

import {TextInp} from './inputs';
import {BorderButton} from './buttons';
import {useLogin} from '../hooks';
import {LoginError} from './errors';
import {STYLES, ScreenHeight} from '../Styles';

type LoginFormProps = {
  toSignUp: () => void;
  toProfile: () => void;
};

export const LoginForm = ({toSignUp, toProfile}: LoginFormProps) => {
  const {email, password, setEmail, setPassword, submit, success, error} =
    useLogin();

  useEffect(() => {
    if (success) toProfile();
  }, [success]);
  return (
    <View style={[STYLES.flexCol]}>
      <View
        style={[
          {
            height: ScreenHeight / 64,
          },
        ]}
      />
      <LoginError error={error} />
      <TextInp
        disableCapLock
        text={email}
        setText={setEmail}
        placeHolder="Email"
      />
      <TextInp
        secure
        disableCapLock
        text={password}
        setText={setPassword}
        placeHolder="Password"
      />

      <BorderButton text={'Login'} onPress={submit} />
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
        text={'Sign Up'}
        onPress={toSignUp}
      />
    </View>
  );
};

const styles = StyleSheet.create({});
