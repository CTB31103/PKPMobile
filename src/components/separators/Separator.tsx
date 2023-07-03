import {StyleProp, StyleSheet, Text, View, ViewStyle} from 'react-native';
import React from 'react';
import {STYLES} from '../../Styles';
import {colorFormatter} from '../../utils';

type SeparatorProps = {
  opaque?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Separator({opaque, style}: SeparatorProps) {
  return (
    <View
      style={[
        STYLES.width100,
        STYLES.mv10,
        {
          height: 2,
          backgroundColor: colorFormatter(
            `secondary${opaque ? '-opaque' : ''}`,
          ),
        },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({});
