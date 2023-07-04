import {Text, View} from 'react-native';
import {STYLES, ScreenWidth} from '../Styles';
import {useMustBeUserKind, useSetHeader} from '../hooks';
import {PaymentInfoProps} from '../navigation';
import {useUser} from '../providers';
import {UserKind} from '../interfaces';
import {AddCardInfo, CardInfo, CardList} from '../components';
import {ScrollView} from 'react-native-gesture-handler';

export const PaymentInfoPage = ({navigation}: PaymentInfoProps) => {
  const {member, customer, user, isMember} = useMustBeUserKind({});

  let cards = customer.cards.sort((a, b) => (b.defaultMethod ? 1 : -1));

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

  /**
   * Card Scroll View
   */

  // const translateX = useSharedValue(0);

  // const panGesture = Gesture.Pan()
  //   .onBegin(e => {
  //     'worklet';
  //     // console.log(stringify(e));
  //     // console.log('Begin At');
  //     // console.log();
  //   })
  //   .onUpdate(e => {
  //     translateX.value = e.absoluteX;
  //   })
  //   .onEnd(e => {
  //     'worklet';
  //     // console.log(stringify(e));
  //     // console.log('Ended At');
  //     // console.log();
  //   });

  // const animatedStyle = useAnimatedStyle(() => {
  //   return {
  //     transform: [
  //       {
  //         translateX: translateX.value,
  //       },
  //     ],
  //   };
  // }, []);

  return (
    <View style={[STYLES.page]}>
      <CardList horizontal cards={cards} toAddCard={toAddCard} />
      <View style={[STYLES.flex]}>
        <Text>Hello</Text>
      </View>
    </View>
  );
};
