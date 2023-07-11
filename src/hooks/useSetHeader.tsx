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
    if (!timeout) setHeader(options);

    let clearFn = setTimeout(() => {
      setHeader(options);
    }, timeout);

    return () => {
      if (!timeout) clearTimeout(clearFn);
    };
  }, dependencies ?? []);

  useFocusEffect(headerSetup);

  return;
};
