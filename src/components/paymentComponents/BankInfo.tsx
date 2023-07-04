import {Pressable, Text, View} from 'react-native';
import {STYLES, ScreenHeight} from '../../Styles';
import {MyIcon, TapIcon} from '../Icons';

type BankInfoProps = {
  onPress?: () => void;
};

export const BankInfoHeight = ScreenHeight / 10;

export const BankInfo = ({onPress}: BankInfoProps) => {
  return (
    <View style={[STYLES.bgLight, STYLES.rad10, STYLES.mv15, STYLES.shadow1]}>
      <Pressable
        onPress={onPress}
        style={({pressed}) => [
          STYLES.flexRow,
          STYLES.ph10,

          STYLES.pv10,
          STYLES.rad10,
          STYLES.bgWhite,
          {
            justifyContent: 'center',
            height: BankInfoHeight,
            opacity: pressed ? 0.75 : 1,
          },
        ]}>
        <View style={[STYLES.center]}>
          <MyIcon name="bank" size={STYLES.fs3.fontSize} />
        </View>
        <View style={[STYLES.mh15, STYLES.flex]}>
          <Text style={[STYLES.fs2, STYLES.colorSecondary, STYLES.bold]}>
            Bank Name
          </Text>
          <Text style={[STYLES.fs1, STYLES.colorSecondary]}>
            Routing Number
          </Text>
          <Text style={[STYLES.fs1, STYLES.colorSecondary]}>
            Account Number Last Four
          </Text>
        </View>
        <View>
          <TapIcon
            name="trash"
            onPress={() => {}}
            color={{active: 'teritiary', inactive: 'secondary'}}
          />
        </View>
      </Pressable>
    </View>
  );
};
