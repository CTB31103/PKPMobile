import {StyleSheet, Text, View} from 'react-native';
import React, {useEffect} from 'react';

import {TextInp} from '../inputs';
import {BorderButton} from '../buttons';
import {
  LoginErrorType,
  useErrorMessage,
  useLogin,
  useSuccess,
  useUserStorage,
} from '../../hooks';
import {LoginError} from '../errors';
import {STYLES, ScreenHeight} from '../../Styles';
import {useToast} from '../../hooks';
import {useUser} from '../../providers';

type LoginFormProps = {
  toSignUp: () => void;
  toProfile: () => void;
};

export const LoginForm = ({toSignUp, toProfile}: LoginFormProps) => {
  const {user} = useUser();
  const {email, password, setEmail, setPassword, submit, success, error} =
    useLogin();
  const {successMessage} = useToast();

  useErrorMessage<LoginErrorType>({
    error,
    generateMessage: key => {
      if (key === 'email') return 'Missing Email/Username';
      if (key === 'password') return 'Missing Password';

      if (key === 'socket') return 'Connection Error';

      return '';
    },
  });

  useSuccess(success, () => {
    if (!success) return;
    successMessage({
      title: 'Success',
      subTitle: `Welcome ${user?.firstName} ${user?.lastName}`,
      props: {
        icon: {
          name: 'user',
          hidden: false,
        },
      },
    });
    toProfile();
  });

  return (
    <View style={[STYLES.flexCol]}>
      <View
        style={[
          {
            height: ScreenHeight / 64,
          },
        ]}
      />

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
