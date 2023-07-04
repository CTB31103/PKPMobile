import {Pressable, Text, View} from 'react-native';
import {STYLES, ScreenHeight} from '../../Styles';
import {MyIcon, TapIcon} from '../Icons';
import {BankInfoHeight} from './BankInfo';

type AddBankInfoProps = {
  onPress?: () => void;
};

export const AddBankInfo = ({onPress}: AddBankInfoProps) => {
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        STYLES.mv15,
        STYLES.rad10,
        STYLES.bgPrimary,
        {
          opacity: pressed ? 0.75 : 1,
          minHeight: BankInfoHeight,
        },
      ]}>
      <View style={[STYLES.flex, STYLES.bgLight, STYLES.rad10, STYLES.shadow1]}>
        <View
          style={[
            STYLES.rad10,
            STYLES.flexRow,
            STYLES.bgSecondaryOpaque,
            STYLES.flex,
            STYLES.ph10,
            STYLES.pv10,
          ]}>
          <View style={[STYLES.center]}>
            <MyIcon color="white" name="bank" size={STYLES.fs3.fontSize} />
          </View>
          <View
            style={[
              STYLES.mh15,
              {justifyContent: 'center'},
              STYLES.height100,
              STYLES.flex,
            ]}>
            <Text style={[STYLES.fs2, STYLES.colorWhite, STYLES.bold]}>
              Add Bank Account
            </Text>
          </View>
          <View>
            <MyIcon color={'white'} name="add" size={STYLES.fs3.fontSize} />
          </View>
        </View>
      </View>
    </Pressable>
  );
};
