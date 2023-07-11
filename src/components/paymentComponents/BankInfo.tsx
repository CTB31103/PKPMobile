import {Pressable, Text, View} from 'react-native';
import {STYLES, ScreenHeight} from '../../Styles';
import {Loading, MyIcon, TapIcon} from '../Icons';
import {IBankAccount} from '../../interfaces';
import {Default} from './Default';

type BankInfoProps = {
  onPress?: () => void;
  loading?: string | null;
  bank: IBankAccount;
  trashPress?: () => void;
  trashLoad?: string | null;
};

export const BankInfoHeight = ScreenHeight * 0.1;

export const BankInfo = ({
  onPress,
  loading,
  bank,
  trashPress,
  trashLoad,
}: BankInfoProps) => {
  return (
    <View
      style={[STYLES.mv15, bank.defaultMethod ? {marginTop: 5} : undefined]}>
      {bank.defaultMethod ? <Default /> : null}

      {loading && loading === bank.paymentId ? (
        <View
          style={[
            STYLES.flex,
            STYLES.center,
            STYLES.rad10,
            STYLES.bgWhite,
            STYLES.ph10,
            STYLES.pv10,
            STYLES.rad10,
            STYLES.shadow1,
            {minHeight: BankInfoHeight},
          ]}>
          <Loading />
        </View>
      ) : (
        <Pressable
          onPress={onPress}
          style={({pressed}) => [
            STYLES.rad10,

            {
              opacity: pressed ? 0.75 : 1,
              minHeight: BankInfoHeight,
            },
          ]}>
          <View
            style={[
              STYLES.flex,
              STYLES.bgWhite,
              bank.defaultMethod
                ? {
                    backgroundColor: STYLES.bgPrimary.backgroundColor,
                    opacity: 0.5,
                  }
                : STYLES.bgWhite,
              STYLES.ph10,
              STYLES.pv10,
              STYLES.rad10,
              STYLES.shadow1,
              STYLES.flexRow,
            ]}>
            <View style={[STYLES.center]}>
              <MyIcon
                name="bank"
                color={bank.defaultMethod ? 'white' : 'primary'}
                size={STYLES.fs3.fontSize}
              />
            </View>
            <View
              style={[STYLES.mh15, {justifyContent: 'center'}, STYLES.flex]}>
              <Text
                style={[
                  STYLES.fs2,
                  bank.defaultMethod
                    ? STYLES.colorWhite
                    : STYLES.colorSecondary,
                  STYLES.bold,
                ]}>
                {bank.bankName}
              </Text>
              <Text
                style={[
                  STYLES.fs1,
                  STYLES.mv5,
                  bank.defaultMethod
                    ? STYLES.colorWhite
                    : STYLES.colorSecondary,
                ]}>
                {bank.routingNumber}
              </Text>
              <Text
                style={[
                  STYLES.fs1,
                  bank.defaultMethod
                    ? STYLES.colorWhite
                    : STYLES.colorSecondary,
                ]}>
                {bank.name}
              </Text>
            </View>
            <View>
              {trashPress && trashLoad && trashLoad === bank?.paymentId ? (
                <Loading color="secondary" />
              ) : trashPress ? (
                <TapIcon
                  name="trash"
                  onPress={trashPress}
                  color={{
                    active: 'teritiary',
                    inactive: bank.defaultMethod ? 'white' : 'secondary',
                  }}
                />
              ) : null}
            </View>
          </View>
        </Pressable>
      )}
    </View>
  );
};
