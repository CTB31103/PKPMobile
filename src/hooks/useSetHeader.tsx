import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import {useFocusEffect} from '@react-navigation/native';

import {SetHeaderProps, useHeader} from '../providers';

export const useSetHeader = (
  options: SetHeaderProps,
  dependencies?: any[],
  timeout?: number,
) => {
  const {setHeader} = useHeader();

  const headerSetup = useCallback(() => {
    // console.log('Screen Focused');
    if (!timeout) setHeader(options);

    let clearFn = setTimeout(() => {
      setHeader(options);
    }, timeout);

    return () => {
      // console.log('Screen Unfocus');
      if (!timeout) clearTimeout(clearFn);
    };
  }, dependencies ?? []);

  useFocusEffect(headerSetup);

  return;
};
