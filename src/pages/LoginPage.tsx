import {StyleSheet, Text, View, ScrollView} from 'react-native';
import React, {useCallback, useEffect} from 'react';
import {STYLES} from '../Styles';
import {LoginForm} from '../components';
import {LoginProps} from '../navigation';

import {useSetHeader} from '../hooks';

export function LoginPage({navigation, route}: LoginProps) {
  useSetHeader({
    title: 'Login',
  });

  const toProfile = () => {
    navigation.reset({
      routes: [
        {
          name: 'Drawer',
          params: {
            screen: 'Home',
          },
        },
      ],
    });
  };

  const toSignUp = () => {
    navigation.navigate('SignUp');
  };

  return (
    <View style={[STYLES.page, STYLES.ph30, STYLES.bgLight]}>
      <LoginForm toProfile={toProfile} toSignUp={toSignUp} />
    </View>
  );
}

const styles = StyleSheet.create({});
