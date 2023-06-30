import {SafeAreaView, StatusBar, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import 'react-native-gesture-handler';
import {NavigationContainer} from '@react-navigation/native';

import {
  SocketProvider,
  UserProvider,
  AppProvider,
  useAppProvider,
  HeaderProvider,
} from './src/providers';

import {COLORS, STYLES} from './src/Styles';
import {Header} from './src/components/Header';

import RootStack from './src/navigation/RootStack';
import {useAutoLogin} from './src/hooks';

const App = () => {
  const {safeAreaBottomColor, safeAreaTopColor, barColor} = useAppProvider();

  return (
    <AppProvider>
      <SocketProvider>
        <UserProvider>
          <HeaderProvider>
            <NavigationContainer>
              <SafeAreaView
                style={[{flex: 0, backgroundColor: safeAreaTopColor}]}
              />
              <SafeAreaView
                style={[
                  STYLES.flex,
                  STYLES.page,
                  STYLES.pv30,
                  {
                    backgroundColor: safeAreaBottomColor,
                  },
                ]}>
                <StatusBar
                  animated
                  barStyle={barColor}
                  backgroundColor={COLORS.primary}
                />
                <Header />
                <RootStack />
              </SafeAreaView>
            </NavigationContainer>
          </HeaderProvider>
        </UserProvider>
      </SocketProvider>
    </AppProvider>
  );
};

export default App;

const styles = StyleSheet.create({});
