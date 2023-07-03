import {StyleProp, View, ViewStyle} from 'react-native';
import {AllIconProps, MyIcon} from './MyIcon';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import {useEffect} from 'react';
import {STYLES} from '../../Styles';

type LoadingProps = Partial<AllIconProps> & {
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

export const Loading = ({loading, style, size, color}: LoadingProps) => {
  const shared = useSharedValue(0);
  const animatedStyle = useAnimatedStyle(() => {
    let rotateX = interpolate(shared.value, [0, 1], [0, 540]);
    return {
      transform: [
        {
          rotate: `${rotateX}deg`,
        },
      ],
    };
  }, []);

  useEffect(() => {
    shared.value = withRepeat(
      withTiming(1, {
        duration: 2000,
        // easing: Easing.circle,
        // velocity: 0.25,
        // easing: Easing.linear,
      }),
      -1,
      true,
    );
  }, []);

  if (loading === false) return null;

  return (
    <Animated.View
      style={[
        STYLES.center,
        style,
        animatedStyle,
        {height: size ? size * 1.5 : 25},
      ]}>
      <MyIcon name="load" size={size} color={color} />
    </Animated.View>
  );
};
