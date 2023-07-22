import {Pressable, StyleSheet, ViewStyle} from 'react-native';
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
  opaque?: boolean;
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
  opaque,
  styles,
}: TapIconProps) {
  return (
    <Pressable
      disabled={disabled}
      style={({pressed}) => [
        STYLES.flex,
        pressed && opaque ? {opacity: 0.5} : undefined,
      ]}
      onPress={onPress}
      children={({pressed}) => (
        <MyIcon
          name={name}
          size={size}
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
