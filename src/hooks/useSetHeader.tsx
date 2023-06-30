import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import {useFocusEffect} from '@react-navigation/native';

import {SetHeaderProps, useHeader} from '../providers';

export const useSetHeader = (options: SetHeaderProps, dependencies?: any[]) => {
  const {setHeader} = useHeader();

  const headerSetup = useCallback(() => {
    // console.log('Screen Focused');
    setHeader(options);
    return () => {
      // console.log('Screen Unfocus');
    };
  }, dependencies ?? []);

  useFocusEffect(headerSetup);

  return;
};
