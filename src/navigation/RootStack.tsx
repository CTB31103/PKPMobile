import {View, Text} from 'react-native';
import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {RootStackList} from './types';
import {LoginPage, SignUpPage, HomePage, StripeSignUpPage} from '../pages';

const {Navigator, Screen} = createStackNavigator<RootStackList>();

const RootStack = () => {
  return (
    <Navigator
      initialRouteName="SignUp"
      screenOptions={{
        headerShown: false,
        // gestureEnabled: true,
        // cardOverlayEnabled: true,
        // cardShadowEnabled: true,
        presentation: 'card',
        // transitionSpec
        // cardStyle
        // detachPreviousScreen: false,
      }}>
      <Screen name="Home" component={HomePage} />
      <Screen name="SignUp" component={SignUpPage} />
      <Screen name="Login" component={LoginPage} />
      <Screen name="StripeSignUp" component={StripeSignUpPage} />
    </Navigator>
  );
};

export default RootStack;
