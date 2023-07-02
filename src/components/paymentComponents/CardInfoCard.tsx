import {ReactNode} from 'react';
import {Pressable, Text, View} from 'react-native';
import {STYLES, ScreenHeight, ScreenWidth} from '../../Styles';
import {colorFormatter} from '../../utils';

type CardInfoCardProps = {
  children: ReactNode;
  color?: string;
  onPress?: () => void;
  isDefault?: boolean;
};

export const CardInfoCard = ({
  children,
  color,
  onPress,
  isDefault,
}: CardInfoCardProps) => {
  return (
    <Pressable
      style={({pressed}) => [
        STYLES.ph30,
        {
          width: ScreenWidth,
          opacity: onPress && pressed ? 0.9 : undefined,
        },
      ]}
      onPress={onPress}>
      {isDefault ? (
        <View style={[STYLES.center, {marginBottom: 10}]}>
          <View
            style={[STYLES.rad15, STYLES.bgPrimary, STYLES.ph15, STYLES.pv5]}>
            <Text style={[STYLES.fs1, STYLES.colorWhite]}>Default</Text>
          </View>
        </View>
      ) : null}
      <View
        style={[
          STYLES.bgWhite,
          STYLES.rad20,
          STYLES.shadow1,
          {
            height: (ScreenHeight / 20) * 4.5,
          },
        ]}>
        <View
          style={[
            STYLES.width100,
            STYLES.height100,
            STYLES.pv15,
            STYLES.ph15,
            STYLES.rad20,

            {
              backgroundColor: color ? colorFormatter(color) : undefined,
            },
          ]}>
          {children}
        </View>
      </View>
    </Pressable>
  );
};
