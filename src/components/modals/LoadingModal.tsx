import {useEffect} from 'react';
import {STYLES} from '../../Styles';
import {Loading} from '../Icons';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import {useDims} from '../../hooks';

type LoadingModalProps = {
  loading?: boolean;
};

export const LoadingModal = ({loading}: LoadingModalProps) => {
  const {dims, onLayout} = useDims();
  const animValue = useSharedValue(0);

  const animStyle = useAnimatedStyle(() => {
    let translateY = interpolate(animValue.value, [0, 1], [dims.height, 0]);
    return {
      transform: [
        {
          translateY,
        },
      ],
    };
  }, [dims.height]);

  useEffect(() => {
    if (loading) open();
    else close();
  }, [loading]);

  const open = () => {
    animValue.value = withSpring(1, {
      duration: 150,
    });
  };

  const close = () => {
    animValue.value = withSpring(0, {
      duration: 150,
    });
  };

  return (
    <Animated.View
      onLayout={onLayout}
      style={[
        STYLES.bgSecondaryOpaque,
        STYLES.width100,
        STYLES.height100,
        STYLES.absolute,
        STYLES.center,
        animStyle,
        {left: 0, top: 0, zIndex: 10},
      ]}>
      <Loading color="white" size={STYLES.fs3.fontSize} />
    </Animated.View>
  );
};
