import {ReactNode, useEffect} from 'react';
import {LayoutChangeEvent, View} from 'react-native';
import {useDims, useInit, useLog, useOpen, useTimeout} from '../hooks';
import {STYLES, ScreenHeight} from '../Styles';
import {useAppProvider} from '../providers';
import {colorFormatter, stringify} from '../utils';
import Animated, {
  interpolate,
  runOnJS,
  runOnUI,
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import {TapIcon} from './Icons';
import {
  PanGestureHandler,
  PanGestureHandlerGestureEvent,
} from 'react-native-gesture-handler';

type BottomSheetProps = {
  open?: boolean;
  setOpen: (val: boolean) => void;
  children: ReactNode;
};

type GestureContext = {
  translateY: number;
};

export const BottomSheet = ({open, setOpen, children}: BottomSheetProps) => {
  const {setSafeAreaBottomColor} = useAppProvider();
  const {dims, onLayout} = useDims();
  const {dims: root, onLayout: onLayoutRoot} = useDims();
  const [setTimeout, runTimeout] = useTimeout();
  const [setOpacityTimeout, runOpacityTimeout] = useTimeout();
  const {isOpen: visible, open: visibleOpen, close: visibleClose} = useOpen();

  const ROOT_HEIGHT = root.height + 0.0001;
  const HEIGHT = dims.height + 0.0001;

  const closedHeight = Math.floor(ROOT_HEIGHT);
  const openHeight = Math.floor(60);

  const MAX_OVER_UNDER = Math.floor(30);

  const translateY = useSharedValue(10000);
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: translateY.value,
        },
      ],
    };
  }, [translateY]);

  useInit(() => {
    setOpacityTimeout(() => {
      visibleOpen();
    }, 500);
    runOpacityTimeout();
  });

  useEffect(() => {
    if (dims.height <= 0) return;
    translateY.value = closedHeight;
  }, [root.height]);

  useEffect(() => {
    onOpenChange();
    return () => {
      // log(`Clean Up`, false);
      onClose();
    };
  }, [open]);

  const onOpenChange = () => {
    // log(`Open Change`, false);
    if (open) {
      // log(`Opening to ${openHeight}`);
      translateY.value = withSpring(openHeight, {
        duration: 1250,
      });
      setSafeAreaBottomColor(`white`);
      setTimeout(() => {}, 50);
      runTimeout();
      return;
    }
    onClose();
  };

  const onClose = () => {
    // log(`Closing to ${closedHeight}`);
    translateY.value = withSpring(closedHeight, {
      duration: 1250,
    });
    setTimeout(() => {
      setSafeAreaBottomColor(`secondary`);
    }, 50);
    runTimeout();
  };

  const closeSheet = () => {
    setOpen(false);
  };

  const onGesture = useAnimatedGestureHandler<
    PanGestureHandlerGestureEvent,
    GestureContext
  >({
    onStart: (event, context) => {
      context.translateY = translateY.value;
    },
    onActive: (event, context) => {
      let newValue = event.translationY + context.translateY;
      // if (newValue % 5 == 0) logs && console.log(`Scroll: ${newValue}`);

      if (newValue < openHeight - MAX_OVER_UNDER * 5) {
        newValue = openHeight - MAX_OVER_UNDER;
      }

      if (newValue < openHeight - MAX_OVER_UNDER) {
        if (Math.floor(newValue) % 2 == 0)
          newValue = openHeight - MAX_OVER_UNDER;
        else newValue = openHeight - MAX_OVER_UNDER - 5;
      }

      translateY.value = newValue;
    },
    onEnd: () => {
      // logs && console.log(``);
      if (
        translateY.value > openHeight - MAX_OVER_UNDER &&
        translateY.value > openHeight
      ) {
        runOnJS(closeSheet)();
        return;
      }

      translateY.value = withSpring(openHeight, {
        duration: 750,
      });
    },
  });

  return (
    <PanGestureHandler onGestureEvent={onGesture}>
      <Animated.View
        onLayout={onLayoutRoot}
        style={[
          STYLES.width100,
          STYLES.bgWhite,
          STYLES.shadow1,
          STYLES.rad30,
          STYLES.absolute,
          {
            bottom: 0,
            height: HEIGHT + 60,
            borderBottomLeftRadius: 0,
            borderBottomEndRadius: 0,
            opacity: visible ? 1 : 0,
            zIndex: open ? 2 : 1,
          },
          animatedStyle,
        ]}>
        <View onLayout={onLayout}>
          <View
            style={[
              STYLES.width100,
              STYLES.relative,
              STYLES.center,
              STYLES.pv20,
            ]}>
            <View
              style={[
                STYLES.border,
                STYLES.rad15,
                {width: '35%', borderColor: colorFormatter('secondary-opaque')},
              ]}
            />
          </View>
          {children}
        </View>
      </Animated.View>
    </PanGestureHandler>
  );
};
