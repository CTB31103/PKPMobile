import {
  StyleSheet,
  Text,
  View,
  TextInput,
  ViewStyle,
  TextStyle,
} from 'react-native';
import React from 'react';
import {BaseTextInputProps} from './types';
import {STYLES} from '../../Styles';
import {useOpen} from '../../hooks';
import {colorFormatter} from '../../utils';

type TextInpProps = BaseTextInputProps & {
  secure?: boolean;
  disableCapLock?: boolean;
  styles?: {
    root?: ViewStyle;
    placeHolder?: TextStyle;
    border?: ViewStyle;
    input?: TextStyle;
  };
};

export function TextInp({
  text,
  setText,
  placeHolder,
  styles,
  secure,
  disableCapLock,
}: TextInpProps) {
  const {isOpen, close, open} = useOpen();
  return (
    <View style={[STYLES.mv10, styles?.root]}>
      <Text
        style={[
          STYLES.fs1,
          isOpen ? STYLES.colorPrimary : STYLES.colorSecondary,
          {paddingLeft: 10},
          styles?.placeHolder,
        ]}>
        {placeHolder}
      </Text>
      <View
        style={[
          STYLES.border,
          STYLES.rad10,
          STYLES.flexRow,
          // STYLES.flex,
          {
            borderColor: isOpen ? colorFormatter('primary') : undefined,
          },
          styles?.border,
        ]}>
        <TextInput
          onFocus={open}
          onBlur={close}
          secureTextEntry={secure}
          autoCapitalize={disableCapLock ? 'none' : undefined}
          style={[
            STYLES.height100,
            STYLES.flex,
            STYLES.center,
            STYLES.bold,
            STYLES.fs2,
            STYLES.ph10,
            STYLES.pv10,
            isOpen ? STYLES.colorPrimary : STYLES.colorSecondary,
            styles?.input,
          ]}
          value={text}
          onChangeText={newText => setText(newText)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
