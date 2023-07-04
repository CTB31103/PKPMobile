import {Text, View} from 'react-native';
import {STYLES, ScreenWidth} from '../Styles';
import {useMustBeUserKind, useSetHeader} from '../hooks';
import {PaymentInfoProps} from '../navigation';
import {useUser} from '../providers';
import {UserKind} from '../interfaces';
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

  let cards = customer.cards.sort((a, b) => (b.defaultMethod ? 1 : -1));
  let banks = isMember ? member.bankAccounts : [];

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

  const toAddCard = () => {
    navigation.navigate('AddCardModal');
  };

  const toAddBank = () => {
    navigation.navigate('AddBankModal');
  };

  return (
    <ScrollView style={[STYLES.page]}>
      <CardList
        onCardPress={id => {
          console.log(id);
          console.log();
        }}
        horizontal
        cards={cards}
        toAddCard={toAddCard}
      />
      <View style={[STYLES.ph30]}>
        <TitleHeader title="Payout Info" />
        <AddBankInfo onPress={toAddBank} />
        {banks.map(bank => (
          <BankInfo bank={bank} key={bank.paymentId} />
        ))}
      </View>
    </ScrollView>
  );
};
