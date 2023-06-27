import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import {useFocusEffect} from '@react-navigation/native';

import {SetHeaderProps, useHeader} from '../providers';

export const useSetHeader = (options: SetHeaderProps, screenName?: string) => {
  const {setHeader} = useHeader();

  const headerSetup = useCallback(() => {
    // console.log(`${screenName ?? options.title} focus`);
    setHeader(options);
    return () => {
      // console.log(`${screenName ?? options.title} unfocus`);
    };
  }, []);

  useFocusEffect(headerSetup);

  return;
};
