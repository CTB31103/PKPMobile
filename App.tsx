import {SafeAreaView, StatusBar, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import 'react-native-gesture-handler';
import {NavigationContainer} from '@react-navigation/native';

import RootStack from './src/navigation/RootStack';
import {OnlineProviders, UIProviders} from './src/providers';
import {StripeProvider} from '@stripe/stripe-react-native';

const App = () => {
  return (
    <UIProviders>
      <OnlineProviders>
        <RootStack />
      </OnlineProviders>
    </UIProviders>
  );
};

export default App;

const styles = StyleSheet.create({});
