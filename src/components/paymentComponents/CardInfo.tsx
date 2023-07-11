import {Animated, Text, View} from 'react-native';
import {STYLES, ScreenHeight, ScreenWidth} from '../../Styles';
import {CardInfoCard} from './CardInfoCard';
import {Loading, TapIcon} from '../Icons';
import {capitalizeWords, colorFormatter} from '../../utils';
import {ICardInfo} from '../../interfaces';

type CardInfoProps = {
  type?: 'light' | 'blue';
  cardInfo?: ICardInfo;
  onPress?: () => void;
  loading?: string | null;
  y?: Animated.Value;
  x?: Animated.Value;
  index: number;
  containerHeight?: number;
};

export const CardInfo = ({
  type = 'light',
  cardInfo,
  y,
  x,
  index,
  onPress,
  containerHeight,
  loading,
}: CardInfoProps) => {
  const isLight = type === 'light';

  const backgroundColor = isLight ? 'white' : 'primary-opaque';

  return (
    <CardInfoCard
      onPress={onPress}
      containerHeight={containerHeight}
      y={y}
      x={x}
      index={index}
      isDefault={type === 'blue'}
      color={backgroundColor}>
      <View
        style={[
          STYLES.flexCol,
          STYLES.width100,
          STYLES.height100,
          {justifyContent: 'space-between'},
        ]}>
        <View
          style={[
            STYLES.flexRow,
            STYLES.center,

            {justifyContent: 'space-between'},
          ]}>
          <Text
            style={[
              isLight ? STYLES.colorSecondary : STYLES.colorWhite,

              STYLES.bold,
              STYLES.fs3,
            ]}>
            {cardInfo?.brand
              ? capitalizeWords(cardInfo.brand.toLowerCase())
              : 'Card Type'}
          </Text>
          <View style={[STYLES.center]}>
            {loading && loading === cardInfo?.paymentId ? (
              <Loading color="secondary" />
            ) : (
              <TapIcon
                name="trash"
                size={STYLES.fs3.fontSize}
                onPress={() => {}}
                color={{
                  active: 'teritiary',
                  inactive: isLight ? 'secondary' : 'white',
                }}
              />
            )}
          </View>
        </View>
        <View style={[STYLES.flexCol]}>
          <View
            style={[
              STYLES.flexRow,
              STYLES.center,
              {justifyContent: 'space-between'},
            ]}>
            <Text
              style={[
                STYLES.fs2,
                isLight ? STYLES.colorSecondary : STYLES.colorWhite,
                STYLES.shadow1,
                STYLES.bold,
              ]}>
              {`**** **** **** ${cardInfo?.lastFour ?? '1212'}`}
            </Text>
            <Text
              style={[
                STYLES.fs2,
                isLight ? STYLES.colorSecondary : STYLES.colorWhite,
                STYLES.shadow1,
                STYLES.bold,
              ]}>
              {`${cardInfo?.expiryMonth ?? '05'}/${
                cardInfo?.expiryYear ?? '24'
              }`}
            </Text>
          </View>
          <View
            style={[
              STYLES.flexRow,
              STYLES.center,
              {justifyContent: 'space-between', marginTop: 10},
            ]}>
            <Text
              style={[
                STYLES.fs2,
                isLight ? STYLES.colorSecondary : STYLES.colorWhite,
              ]}>
              {cardInfo?.name ?? 'John Doe'}
            </Text>
          </View>
        </View>
      </View>
    </CardInfoCard>
  );
};
