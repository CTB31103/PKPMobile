import {Animated, Text, View} from 'react-native';
import {CardInfoCard} from './CardInfoCard';
import {STYLES} from '../../Styles';
import {MyIcon} from '../Icons';

type AddCardInfoProps = {
  onPress?: () => void;
  y?: Animated.Value;
  x?: Animated.Value;
  index: number;
  containerHeight?: number;
};

export const AddCardInfo = ({
  onPress,
  x,
  y,
  index,
  containerHeight,
}: AddCardInfoProps) => {
  return (
    <CardInfoCard
      containerHeight={containerHeight}
      index={index}
      y={y}
      x={x}
      onPress={onPress}
      color="secondary-opaque">
      <View
        style={[
          STYLES.flexCol,
          STYLES.width100,
          STYLES.height100,
          STYLES.center,
        ]}>
        <View style={[STYLES.flexRow]}>
          <MyIcon size={STYLES.fs5.fontSize * 2} name="add" color="white" />
        </View>
        <Text style={[STYLES.colorWhite, STYLES.fs3, STYLES.bold]}>
          Add Card
        </Text>
      </View>
    </CardInfoCard>
  );
};
