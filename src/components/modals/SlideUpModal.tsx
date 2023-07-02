import {ReactNode} from 'react';
import {STYLES, ScreenHeight} from '../../Styles';
import {Animated, ViewStyle} from 'react-native';
import {useCardAnimation} from '@react-navigation/stack';
import {colorFormatter} from '../../utils';

type SlideUpModal = {
  children: ReactNode;
  color?: string;
  styles?: ViewStyle;
};

export const SlideUpModal = ({children, color, styles}: SlideUpModal) => {
  const {current} = useCardAnimation();

  return (
    <Animated.View
      style={[
        STYLES.page,
        STYLES.flexCol,
        // STYLES.center,
        STYLES.bgSecondaryOpaque,
        {
          backgroundColor: colorFormatter(color),
          transform: [
            {
              translateY: current.progress.interpolate({
                inputRange: [0, 1],
                outputRange: [ScreenHeight, 0],
                extrapolate: 'clamp',
              }),
            },
          ],
        },
        styles,
      ]}>
      {children}
    </Animated.View>
  );
};
