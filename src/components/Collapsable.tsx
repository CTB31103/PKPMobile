import React, {useCallback, useEffect} from 'react';
import {STYLES} from '../Styles';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

type CollapsableProps = {
  open: boolean;
  duration?: number;
  children: React.ReactNode;
};

export const Collapsable = ({children, open, duration}: CollapsableProps) => {
  const sharedValue = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    const number = interpolate(sharedValue.value, [0, 1], [0, 100]);
    return {
      maxHeight: `${number}%`,
    };
  }, []);

  useEffect(() => {
    animate(open);
  }, [open]);

  const animate = useCallback((open: boolean) => {
    sharedValue.value = withTiming(open ? 1 : 0, {
      duration: duration ?? 500,
    });
  }, []);

  return (
    <Animated.View
      style={[STYLES.width100, {overflow: 'hidden'}, animatedStyle]}>
      {children}
    </Animated.View>
  );
};
