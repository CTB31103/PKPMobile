import {ReactNode, useEffect} from 'react';
import {STYLES, ScreenHeight} from '../../Styles';
import {Animated, ViewStyle} from 'react-native';
import {useCardAnimation} from '@react-navigation/stack';
import {colorFormatter, stringify} from '../../utils';
import {useAppProvider} from '../../providers';
import {useInit, useLog} from '../../hooks';

type SlideUpModal = {
  children: ReactNode;
  color?: string;
  styles?: ViewStyle;
};

export const SlideUpModal = ({children, color, styles}: SlideUpModal) => {
  const Log = useLog(true);
  const {current} = useCardAnimation();
  const {setSafeAreaTopColor} = useAppProvider();

  useEffect(() => {
    setSafeAreaTopColor('secondary-opaque');
    return () => {
      setSafeAreaTopColor('white');
    };
  }, []);

  // useEffect(() => {
  //   Log(stringify(closing));
  // }, [closing]);

  // if (current.progress > 0) {
  //   Log(`Up`);
  // }

  return (
    <Animated.View
      style={[
        STYLES.page,
        STYLES.flexCol,
        // STYLES.center,
        STYLES.bgSecondaryOpaque,
        {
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
        color
          ? {
              backgroundColor: colorFormatter(color),
            }
          : undefined,
        styles,
      ]}>
      {children}
    </Animated.View>
  );
};
