import {Text, View} from 'react-native';
import {STYLES, ScreenWidth} from '../Styles';
import {
  useErrorMessage,
  useMustBeUserKind,
  useRemovePaymentMethod,
  useSetHeader,
  useSuccess,
  useToast,
} from '../hooks';
import {PaymentInfoProps} from '../navigation';
import {useUser} from '../providers';
import {PaymentKind, UserKind} from '../interfaces';
import {
  AddBankInfo,
  AddCardInfo,
  BankInfo,
  CardInfo,
  CardList,
} from '../components';
import {ScrollView} from 'react-native-gesture-handler';
import {TitleHeader} from '../components/separators';

export const PaymentInfoPage = ({navigation}: PaymentInfoProps) => {
  const {member, customer, user, isMember} = useMustBeUserKind({});
  const {successMessage} = useToast();

  const {removePaymentMethod, error, success, loading} =
    useRemovePaymentMethod();

  let cards = customer.cards
    .sort((a, b) => (b.defaultMethod ? 1 : -1))
    .filter(val => !val.disabled);
  let banks = isMember ? member.bankAccounts.filter(val => !val.disabled) : [];

  useSetHeader(
    {
      title: 'Payment Info',
      icon1: {
        name: 'left',
        hidden: false,
        onPress: () => {
          navigation.goBack();
        },
      },
      icon2: {
        hidden: true,
      },
      icon3: {
        hidden: true,
      },
      icon4: {
        hidden: true,
      },
    },
    [],
  );

  useErrorMessage({
    error,
    generateMessage: key => {
      if (key === 'user') return 'Must be Logged In';
      if (key === 'socket') return 'Connection Error... Please try again later';
      return '';
    },
  });

  const removeSuccessMessage = () => {
    if (!success) return;
    successMessage({
      title: 'Success',
      subTitle: 'Method Removed',
      props: {
        icon: {
          name: 'trash',
          hidden: false,
          inactiveColor: 'teritiary',
          activeColor: 'teritiary',
        },
      },
    });
  };

  useSuccess(success, removeSuccessMessage);

  const toAddCard = () => {
    navigation.navigate('AddCardModal');
  };

  const toAddBank = () => {
    navigation.navigate('AddBankModal');
  };

  return (
    <ScrollView style={[STYLES.page]}>
      <CardList
        loading={loading}
        onCardPress={id => {
          removePaymentMethod(id, PaymentKind.Card);
        }}
        horizontal
        cards={cards}
        toAddCard={toAddCard}
      />
      {isMember ? (
        <View style={[STYLES.ph30]}>
          <TitleHeader title="Payout Info" />
          <AddBankInfo onPress={toAddBank} />
          {banks.map(bank => (
            <BankInfo
              loading={loading}
              onPress={() => {
                removePaymentMethod(bank.paymentId, PaymentKind.Card);
              }}
              bank={bank}
              key={bank.paymentId}
            />
          ))}
          <View style={{height: 150}} />
        </View>
      ) : null}
    </ScrollView>
  );
};
