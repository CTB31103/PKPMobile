import {Pressable, StyleProp, StyleSheet, Text, ViewStyle} from 'react-native';
import React from 'react';
import {BaseButtonProps} from './types';
import {colorFormatter} from '../../utils';
import {STYLES} from '../../Styles';
import {Loading} from '../Icons';

type BorderButtonProps = BaseButtonProps & {
  loading?: boolean;
  disabled?: boolean;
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
    both?: {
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
  disabled,
  onPress,
  styles,
  colors,
  loading,
}: BorderButtonProps) {
  return (
    <Pressable
      disabled={disabled}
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
            ? colorFormatter(
                colors?.active?.border ?? colors?.both?.border ?? 'primary',
              )
            : colorFormatter(
                colors?.inactive?.border ?? colors?.both?.border ?? undefined,
              ),
          backgroundColor: pressed
            ? colorFormatter(
                colors?.active?.background ??
                  colors?.both?.background ??
                  'primary',
              )
            : colorFormatter(
                colors?.inactive?.background ??
                  colors?.both?.background ??
                  undefined,
              ),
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
                  ? colorFormatter(
                      colors?.active?.text ?? colors?.both?.text ?? 'white',
                    )
                  : colorFormatter(
                      colors?.inactive?.text ??
                        colors?.both?.text ??
                        'secondary',
                    ),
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
