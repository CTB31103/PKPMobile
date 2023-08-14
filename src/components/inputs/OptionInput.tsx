import {Pressable, StyleSheet, Text, View, ViewStyle} from 'react-native';
import React from 'react';
import {useOpen} from '../../hooks';
import {STYLES} from '../../Styles';
import {Collapsable} from '../Collapsable';
import {colorFormatter} from '../../utils';

type OptionInputProps = {
  value: string;
  setValue: (val: string) => void;
  options: Options[];
  placeHolder?: string;
  styles?: {
    root?: ViewStyle;
  };
};

type Options = {
  key: string;
  value: string;
  text?: string;
};

type OptionInputOptionProps = Omit<Options, 'key'> & {
  onPress: () => void;
};

const OptionInputOption = ({
  value,
  onPress,

  text,
}: OptionInputOptionProps) => {
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        STYLES.pv10,
        STYLES.bgWhite,
        pressed ? STYLES.shadow1 : undefined,
        {marginTop: STYLES.mv10.marginVertical},
        STYLES.ph10,
        STYLES.border,
        STYLES.rad10,
        {borderColor: pressed ? colorFormatter('primary') : undefined},
      ]}
      children={({pressed}) => (
        <Text
          style={[
            STYLES.fs1,
            pressed ? STYLES.colorPrimary : STYLES.colorSecondary,
          ]}>
          {text ?? value}
        </Text>
      )}
    />
  );
};

export const OptionInput = ({
  value,
  setValue,
  placeHolder,
  options,
  styles,
}: OptionInputProps) => {
  const selected = options.filter(val => val.value === value)[0];
  const {isOpen, toggle} = useOpen();

  const select = (val: string) => {
    setValue(val);
    toggle();
  };
  return (
    <View style={[STYLES.mv10, STYLES.width100, styles?.root]}>
      <Pressable
        onPress={toggle}
        style={({pressed}) => []}
        children={({pressed}) => (
          <View>
            <Text
              style={[
                pressed ? STYLES.colorPrimary : STYLES.colorSecondary,
                STYLES.ph10,
                STYLES.fs1,
              ]}>
              {placeHolder}
            </Text>
            <View
              style={[
                STYLES.border,
                STYLES.rad10,
                STYLES.ph10,
                STYLES.pv10,
                STYLES.bgWhite,
                {borderColor: pressed ? colorFormatter('primary') : undefined},
              ]}>
              <Text
                style={[
                  pressed ? STYLES.colorPrimary : STYLES.colorSecondary,
                  STYLES.fs2,
                  STYLES.bold,
                ]}>
                {selected?.text ?? value}
              </Text>
            </View>
          </View>
        )}
      />

      <Collapsable open={isOpen}>
        {options.map(val => {
          return (
            <OptionInputOption
              key={val.key}
              value={val.value}
              text={val.text}
              onPress={() => select(val.value)}
            />
          );
        })}
      </Collapsable>
    </View>
  );
};

const styles = StyleSheet.create({});
