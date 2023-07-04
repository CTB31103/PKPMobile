import {Pressable, StyleSheet, Text, View, ViewStyle} from 'react-native';
import React from 'react';
import {MyIcon, IconNames} from './MyIcon';
import {STYLES} from '../../Styles';

type TapIconProps = {
  name: IconNames;
  backgroundColor?: {
    active?: string;
    inactive?: string;
  };
  styles?: {
    active?: ViewStyle;
    inactive?: ViewStyle;
  };
  size?: number;

  color?: {
    active: string;
    inactive: string;
  };
  disabled?: boolean;
  onPress: () => void;
};

export function TapIcon({
  onPress,
  backgroundColor,
  name,
  size,
  disabled,
  color,
  styles,
}: TapIconProps) {
  return (
    <Pressable
      disabled={disabled}
      style={[STYLES.flex]}
      onPress={onPress}
      children={({pressed}) => (
        <MyIcon
          name={name}
          size={
            pressed ? (size ? size * 1.1 : STYLES.fs2.fontSize * 1.1) : size
          }
          backgroundColor={
            pressed ? backgroundColor?.active : backgroundColor?.inactive
          }
          color={
            color?.active
              ? pressed
                ? color.active
                : color.inactive
              : undefined
          }
          styles={[pressed ? styles?.active : styles?.inactive]}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({});
