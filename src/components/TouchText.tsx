import {Pressable, StyleProp, Text, TextStyle, ViewStyle} from 'react-native';
import {STYLES} from '../Styles';
import {colorFormatter} from '../utils';

type TouchTextProps = {
  text?: string;
  onPress?: () => void;

  colors?: {
    active?: string;
    inactive?: string;
  };
  styles?: {
    press?: ViewStyle | StyleProp<ViewStyle>;
    text?: TextStyle | StyleProp<TextStyle>;
  };
};

export const TouchText = ({text, onPress, colors, styles}: TouchTextProps) => {
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [styles?.press]}
      children={({pressed}) => (
        <Text
          style={[
            STYLES.colorSecondary,
            STYLES.fs2,
            {
              color: colors
                ? colorFormatter(pressed ? colors.active : colors.inactive)
                : undefined,
            },
            styles?.text,
          ]}>
          {text}
        </Text>
      )}
    />
  );
};
