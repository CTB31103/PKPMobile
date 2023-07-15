import {Pressable, Text, View} from 'react-native';
import {STYLES} from '../Styles';
import {MyIcon, MyIconProps} from './Icons';

type StatisticProps = {
  title: string;
  number?: number | string;
  icon?: MyIconProps;
  onPress?: () => void;
};

export const Statistic = ({title, number, icon, onPress}: StatisticProps) => {
  return (
    <Pressable
      disabled={onPress ? false : true}
      onPress={onPress}
      style={({pressed}) => [
        STYLES.bgWhite,
        STYLES.flexRow,
        STYLES.border,
        pressed ? STYLES.shadow1 : undefined,
        STYLES.width100,
        STYLES.rad10,
        STYLES.ph10,
        STYLES.pv10,
        STYLES.mv10,
        STYLES.center,
        {justifyContent: 'space-between'},
      ]}>
      <Text style={[STYLES.colorSecondary, STYLES.fs2]}>{title}</Text>
      <View>
        {number ? (
          <Text style={[STYLES.colorSecondary, STYLES.fs2]}>{number}</Text>
        ) : null}
        {icon ? <MyIcon {...icon} /> : null}
      </View>
    </Pressable>
  );
};
