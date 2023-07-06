import {StyleSheet, Text} from 'react-native';
import React from 'react';
import 'react-native-gesture-handler';

import RootStack from './src/navigation/RootStack';
import {OnlineProviders, UIProviders} from './src/providers';

const App = () => {
  return (
    <UIProviders>
      <OnlineProviders>
        <RootStack />
        {/* <Text>Home</Text> */}
      </OnlineProviders>
    </UIProviders>
  );
};

export default App;

const styles = StyleSheet.create({});
