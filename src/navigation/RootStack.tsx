import {View, Text} from 'react-native';
import React, {useEffect} from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {RootStackList} from './types';
import {LoginPage, SignUpPage, HomePage, StripeSignUpPage} from '../pages';
import {DrawerNav} from './DrawerNav';
import Toast from 'react-native-toast-message';
import {useAutoLogin, useToast} from '../hooks';
import {useUser} from '../providers';

const {Navigator, Screen} = createStackNavigator<RootStackList>();

const RootStack = () => {
  const {config} = useToast();
  useAutoLogin();

  return (
    <>
      <Navigator
        id="RootStack"
        initialRouteName={'Drawer'}
        screenOptions={{
          headerShown: false,
          presentation: 'card',
        }}>
        <Screen name="SignUp" component={SignUpPage} />
        <Screen name="Login" component={LoginPage} />
        <Screen name="StripeSignUp" component={StripeSignUpPage} />
        <Screen name="Drawer" component={DrawerNav} />
      </Navigator>
      <Toast topOffset={5} visibilityTime={1500} config={config} />
    </>
  );
};

export default RootStack;
