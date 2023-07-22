import {Pressable, Text, View, ViewStyle} from 'react-native';
import {COLORS, STYLES} from '../../Styles';
import {MyIcon} from '../Icons';

type SideDrawerOptionProps = {
  text: string;
  active?: boolean;
  onPress?: () => void;
  styles?: {
    pressable?: ViewStyle;
  };
};
export const SideDrawerOption = ({
  text,
  active,
  onPress,
  styles,
}: SideDrawerOptionProps) => {
  return (
    <Pressable
      style={({pressed}) => [
        STYLES.width100,
        STYLES.border,
        active ? STYLES.bgSecondary : undefined,
        active ? STYLES.pv20 : STYLES.pv15,
        STYLES.ph15,
        {
          marginTop: 15,
          borderTopWidth: 0,
          borderLeftWidth: 0,
          borderRightWidth: 0,

          borderColor: active
            ? COLORS.white
            : pressed
            ? COLORS.primary
            : undefined,
        },
        styles?.pressable,
      ]}
      onPress={onPress}
      children={({pressed}) => (
        <View
          style={[
            STYLES.width100,
            STYLES.center,
            STYLES.flexRow,
            {
              justifyContent: 'space-between',
            },
          ]}>
          <Text
            style={[
              STYLES.fs2,
              active
                ? STYLES.colorWhite
                : pressed
                ? STYLES.colorPrimary
                : STYLES.colorSecondary,
              STYLES.bold,
            ]}>
            {text}
          </Text>
          <View>
            {!active ? (
              <MyIcon
                name="right"
                color={pressed ? COLORS.primary : COLORS.secondary}
              />
            ) : null}
          </View>
        </View>
      )}
    />
  );
};
