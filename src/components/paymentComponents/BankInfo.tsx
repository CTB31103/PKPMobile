import {Pressable, Text, View} from 'react-native';
import {STYLES, ScreenHeight} from '../../Styles';
import {Loading, MyIcon, TapIcon} from '../Icons';
import {IBankAccount} from '../../interfaces';

type BankInfoProps = {
  onPress?: () => void;
  loading?: string | null;
  bank: IBankAccount;
};

export const BankInfoHeight = ScreenHeight * 0.1;

export const BankInfo = ({onPress, loading, bank}: BankInfoProps) => {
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
      <View
        style={[
          STYLES.flex,
          STYLES.bgWhite,
          STYLES.ph10,
          STYLES.pv10,
          STYLES.rad10,
          STYLES.shadow1,
          STYLES.flexRow,
        ]}>
        <View style={[STYLES.center]}>
          <MyIcon name="bank" size={STYLES.fs3.fontSize} />
        </View>
        <View style={[STYLES.mh15, {justifyContent: 'center'}, STYLES.flex]}>
          <Text style={[STYLES.fs2, STYLES.colorSecondary, STYLES.bold]}>
            {bank.bankName}
          </Text>
          <Text style={[STYLES.fs1, STYLES.mv5, STYLES.colorSecondary]}>
            {bank.routingNumber}
          </Text>
          <Text style={[STYLES.fs1, STYLES.colorSecondary]}>
            *****{bank.lastFour}
          </Text>
        </View>
        <View>
          {loading && loading === bank?.paymentId ? (
            <Loading color="secondary" />
          ) : (
            <TapIcon
              name="trash"
              onPress={() => {}}
              color={{active: 'teritiary', inactive: 'secondary'}}
            />
          )}
        </View>
      </View>
    </Pressable>
  );
};
