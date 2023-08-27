import {
  StyleSheet,
  Text,
  View,
  TextInput,
  ViewStyle,
  TextStyle,
} from 'react-native';
import {useRef} from 'react';
import {BaseTextInputProps} from './types';
import {STYLES, ScreenHeight} from '../../Styles';
import {useOpen} from '../../hooks';
import {colorFormatter} from '../../utils';
import {useClickOutside} from 'react-native-click-outside';

export type TextInpProps = BaseTextInputProps & {
  large?: boolean;
  secure?: boolean;
  disableCapLock?: boolean;
  disabled?: boolean;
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
  large,
  styles,
  secure,
  disableCapLock,
  disabled,
}: TextInpProps) {
  const inputRef = useRef<TextInput | null>(null);
  const {isOpen, close, open} = useOpen();
  const clickOutRef = useClickOutside<View>(() => {
    inputRef.current?.blur();
    close();
  });

  return (
    <View ref={clickOutRef} style={[STYLES.mv10, styles?.root]}>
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
          STYLES.bgWhite,
          {
            borderColor: isOpen ? colorFormatter('primary') : undefined,
          },
          styles?.border,
        ]}>
        <TextInput
          editable={!disabled}
          ref={inputRef}
          onFocus={open}
          onBlur={close}
          onTouchCancel={close}
          multiline={large}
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
            {maxHeight: ScreenHeight / 4},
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
