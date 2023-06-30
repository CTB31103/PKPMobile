import {ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useCallback, useEffect} from 'react';

import {SignUpForm} from '../components';
import {SignUpProps} from '../navigation';
import {useSetHeader} from '../hooks';
import {STYLES} from '../Styles';

export const SignUpPage: React.FC<SignUpProps> = ({navigation, route}) => {
  useSetHeader({
    title: 'Sign Up',
    icon1: {
      hidden: false,
      name: 'left',
      onPress: () => {
        navigation.goBack();
      },
    },
    icon2: {
      hidden: true,
    },
    icon3: {
      hidden: true,
    },
    icon4: {
      hidden: true,
    },
  });

  const toLogin = () => {
    navigation.navigate('Login');
  };

  const toHome = () => {
    navigation.navigate('Drawer', {
      screen: 'Home',
    });
  };

  const toStripeSignUp = () => {
    navigation.navigate('StripeSignUp');
  };

  return (
    <ScrollView style={[STYLES.page, STYLES.ph30, STYLES.bgLight]}>
      <SignUpForm
        toHome={toHome}
        toStripeSignUp={toStripeSignUp}
        toLogin={toLogin}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({});
