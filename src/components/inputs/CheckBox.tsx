import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import React from 'react';
import {STYLES} from '../../Styles';
import {useOpen} from '../../hooks';
import {colorFormatter} from '../../utils';

type CheckBoxProps = {
  value: boolean;
  onPress: () => void;
  placeHolder?: string;
  styles?: {
    view?: StyleProp<ViewStyle>;
  };
};

export function CheckBox({value, onPress, placeHolder, styles}: CheckBoxProps) {
  return (
    <View style={[STYLES.mv10, styles?.view]}>
      {/* <Text
        style={[
          STYLES.fs1,
          isOpen ? STYLES.colorPrimary : STYLES.colorSecondary,
          {paddingLeft: 10},
          styles?.placeHolder,
        ]}>
        {placeHolder}
      </Text> */}
      <Pressable
        onPress={onPress}
        style={({pressed}) => [
          STYLES.flexRow,
          STYLES.border,
          STYLES.rad10,
          STYLES.pv10,
          STYLES.ph10,
          {
            justifyContent: 'space-between',
            borderColor: pressed ? colorFormatter('primary') : undefined,
          },
          // styles?.border,
        ]}
        children={({pressed}) => (
          <>
            <Text
              style={[
                STYLES.fs2,
                pressed ? STYLES.colorPrimary : STYLES.colorSecondary,
              ]}>
              {placeHolder}
            </Text>
            <View
              style={[
                STYLES.border,
                {
                  width: STYLES.fs2.fontSize,
                  height: STYLES.fs2.fontSize,
                  borderRadius: STYLES.fs2.fontSize,
                  backgroundColor:
                    value || pressed
                      ? colorFormatter('primary')
                      : colorFormatter('white'),
                },
              ]}></View>
          </>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
