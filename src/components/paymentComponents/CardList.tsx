import {Animated, ScrollView, View} from 'react-native';
import {AddCardInfo} from './AddCardInfo';
import {STYLES, ScreenHeight} from '../../Styles';
import {ICardInfo} from '../../interfaces';
import {CardInfo} from './CardInfo';
import {FlatList} from 'react-native-gesture-handler';
import {useDims} from '../../hooks';

type CardListProps = {
  cards: ICardInfo[];
  horizontal?: boolean;
  loading?: string | null;
  toAddCard?: () => void;
  onCardPress: (paymentId: string) => void;
  trashPress?: (paymentId: string) => void;
  trashLoad?: string | null;
};

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);

export const CardList = ({
  cards,
  toAddCard,
  onCardPress,
  horizontal,
  loading,
  trashPress,
  trashLoad,
}: CardListProps) => {
  const {dims, onLayout} = useDims();
  const y = new Animated.Value(0);
  const x = new Animated.Value(0);

  const onScroll = Animated.event([{nativeEvent: {contentOffset: {y, x}}}], {
    useNativeDriver: true,
  });

  const addCardData: ICardInfo = {
    paymentId: 'Add Card',
    brand: '',
    expiryMonth: 0,
    expiryYear: 0,
    paymentKind: '',
    lastFour: '',
    currency: '',
    country: '',
    defaultMethod: false,
    disabled: false,
    name: '',
  };

  return (
    <AnimatedFlatList
      scrollEventThrottle={16}
      {...{onScroll}}
      // bounces={false}
      onLayout={onLayout}
      horizontal={horizontal}
      data={toAddCard ? [addCardData, ...cards] : cards}
      keyExtractor={item => (item as ICardInfo).paymentId}
      pagingEnabled={horizontal}
      style={[
        STYLES.pv5,
        {
          minHeight: horizontal ? ScreenHeight * 0.3 : undefined,
        },
      ]}
      contentContainerStyle={{
        maxHeight: horizontal ? 250 : undefined,
        alignItems: horizontal ? 'flex-end' : undefined,
      }}
      decelerationRate={0.01}
      ListFooterComponent={
        <View style={horizontal ? {width: 75} : {height: 500}} />
      }
      renderItem={({item: card, index}) => {
        return (
          <View key={(card as ICardInfo).paymentId}>
            {(card as ICardInfo).paymentId === 'Add Card' ? (
              <AddCardInfo
                containerHeight={dims.height}
                index={index}
                y={horizontal ? undefined : y}
                x={horizontal ? x : undefined}
                onPress={toAddCard}
              />
            ) : (
              <CardInfo
                trashPress={() =>
                  trashPress ? trashPress((card as ICardInfo).paymentId) : {}
                }
                trashLoad={trashLoad}
                loading={loading}
                containerHeight={dims.height}
                index={index}
                onPress={() => onCardPress((card as ICardInfo).paymentId)}
                cardInfo={card as ICardInfo}
                type={(card as ICardInfo).defaultMethod ? 'blue' : 'light'}
                y={horizontal ? undefined : y}
                x={horizontal ? x : undefined}
              />
            )}
          </View>
        );
      }}
    />
  );
};
