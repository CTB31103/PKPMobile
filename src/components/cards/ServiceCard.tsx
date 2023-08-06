import {Pressable, Text, View} from 'react-native';
import {IService} from '../../interfaces';
import {STYLES} from '../../Styles';
import {MyIcon} from '../Icons';
import {colorFormatter, sentanceShortener} from '../../utils';
import {useOpen} from '../../hooks';

type ServiceCardProps = {
  service: IService;
  active?: boolean;
  disabled?: boolean;
  onPress?: () => void;
};

export const ServiceCard = ({
  service,
  disabled,
  onPress,
  active,
}: ServiceCardProps) => {
  const color = (pressed: boolean) =>
    colorFormatter(
      disabled
        ? `secondary-opaque`
        : pressed || active
        ? `primary`
        : `secondary`,
    );
  return (
    <Pressable
      onPress={!disabled ? onPress : undefined}
      style={({pressed}) => [
        STYLES.flexRow,
        STYLES.bgWhite,
        STYLES.border,
        STYLES.rad10,
        STYLES.mv10,
        STYLES.pv10,
        STYLES.ph10,
        {borderColor: color(pressed)},
      ]}>
      {({pressed}) => (
        <>
          <View style={[STYLES.center]}>
            <MyIcon
              color={color(pressed)}
              name="buisness"
              size={STYLES.fs2.fontSize}
            />
          </View>
          <View style={[{marginLeft: 15}]}>
            <Text
              style={[
                STYLES.fs2,
                STYLES.bold,
                disabled
                  ? STYLES.colorSecondaryOpaque
                  : pressed || active
                  ? STYLES.colorPrimary
                  : STYLES.colorSecondary,
              ]}>
              {service.title}
            </Text>
            <Text
              style={[
                STYLES.fs1,
                disabled
                  ? STYLES.colorSecondaryOpaque
                  : pressed || active
                  ? STYLES.colorPrimary
                  : STYLES.colorSecondary,
              ]}>
              {sentanceShortener(service.desc, 30)}
            </Text>
          </View>
        </>
      )}
    </Pressable>
  );
};
