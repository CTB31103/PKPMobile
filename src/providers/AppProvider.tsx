import {StatusBarStyle, StyleSheet, Text, View} from 'react-native';
import React, {createContext, useContext, useState} from 'react';
import {COLORS} from '../Styles';
import {colorFormatter} from '../utils';

type AppProviderProps = {
  children: React.ReactNode;
};

type AppProviderContextType = {
  safeAreaTopColor: string;
  setSafeAreaTopColor: (val?: string) => void;
  safeAreaBottomColor: string;
  setSafeAreaBottomColor: (val?: string) => void;
  barColor: StatusBarStyle;
  setBarColor: (val?: StatusBarStyle) => void;
};

const AppProviderContext = createContext<AppProviderContextType>({
  safeAreaTopColor: COLORS.light,
  setSafeAreaTopColor: val => {},
  safeAreaBottomColor: COLORS.secondary,
  setSafeAreaBottomColor: val => {},
  barColor: 'dark-content',
  setBarColor: (val?: StatusBarStyle) => {},
});

export const useAppProvider = () => {
  return useContext(AppProviderContext);
};

export function AppProvider({children}: AppProviderProps) {
  const [safeAreaTopColor, _setSafeAreaTopColor] = useState(COLORS.light);
  const [safeAreaBottomColor, _setSafeAreaBottomColor] = useState(
    COLORS.secondary,
  );
  const [barColor, _setBarColor] = useState<StatusBarStyle>('dark-content');

  const setSafeAreaTopColor = (val?: string) => {
    _setSafeAreaTopColor(colorFormatter(val) ?? COLORS.light);
  };

  const setSafeAreaBottomColor = (val?: string) => {
    _setSafeAreaBottomColor(colorFormatter(val) ?? COLORS.secondary);
  };

  const setBarColor = (val?: StatusBarStyle) => {
    _setBarColor(val ?? 'dark-content');
  };

  const value: AppProviderContextType = {
    safeAreaTopColor,
    safeAreaBottomColor,
    setSafeAreaTopColor,
    setSafeAreaBottomColor,
    barColor,
    setBarColor,
  };

  return (
    <AppProviderContext.Provider value={value}>
      {children}
    </AppProviderContext.Provider>
  );
}

const styles = StyleSheet.create({});
