import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import React from 'react';

import {BaseButtonProps} from './types';
import {colorFormatter} from '../../utils';
import {STYLES} from '../../Styles';
import {Loading} from '../Icons';

type BorderButtonProps = BaseButtonProps & {
  loading?: boolean;
  colors?: {
    active?: {
      border?: string;
      background?: string;
      text?: string;
    };
    inactive?: {
      border?: string;
      background?: string;
      text?: string;
    };
  };
  styles?: {
    both?: {
      root?: StyleProp<ViewStyle>;
      text?: StyleProp<ViewStyle>;
    };
    active?: {
      root?: StyleProp<ViewStyle>;
      text?: StyleProp<ViewStyle>;
    };
    inactive?: {
      root?: StyleProp<ViewStyle>;
      text?: StyleProp<ViewStyle>;
    };
  };
};

export function BorderButton({
  text,
  onPress,
  styles,
  colors,
  loading,
}: BorderButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        STYLES.width100,
        STYLES.border,
        STYLES.pv10,
        STYLES.ph30,
        STYLES.center,
        STYLES.mv10,
        STYLES.rad10,
        {
          borderColor: pressed
            ? colorFormatter(colors?.active?.border ?? 'primary')
            : colorFormatter(colors?.inactive?.border ?? undefined),
          backgroundColor: pressed
            ? colorFormatter(colors?.active?.background ?? 'primary')
            : colorFormatter(colors?.inactive?.background ?? undefined),
        },
        pressed ? styles?.active?.root : styles?.inactive?.root,
        styles?.both?.root,
      ]}
      children={({pressed}) =>
        !loading ? (
          <Text
            style={[
              STYLES.fs2,
              pressed ? STYLES.colorWhite : STYLES.colorSecondary,
              {
                color: pressed
                  ? colorFormatter(colors?.active?.text ?? 'white')
                  : colorFormatter(colors?.inactive?.text ?? 'secondary'),
              },
              pressed ? styles?.active?.text : styles?.inactive?.text,
              styles?.both?.text,
            ]}>
            {text}
          </Text>
        ) : (
          <Loading color="secondary" />
        )
      }
    />
  );
}

const styles = StyleSheet.create({});
