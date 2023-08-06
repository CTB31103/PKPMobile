import {ReactNode, useEffect} from 'react';
import {StyleProp, View, ViewStyle} from 'react-native';
import {
  PanGestureHandler,
  PanGestureHandlerGestureEvent,
} from 'react-native-gesture-handler';
import Animated, {
  AnimationCallback,
  runOnJS,
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  withDecay,
  withSpring,
} from 'react-native-reanimated';
import {COLORS, STYLES, ScreenHeight, ScreenWidth} from '../Styles';
import {useDims} from '../hooks';
import {log, stringify} from '../utils';
import {TapIcon} from './Icons';
import {HorizontalGradient} from './gradients';
import {LoadingModal} from './modals';

type SliderProps = {
  total: number;
  index: number;
  setIndex: (val: number) => void;
  children: ReactNode | ReactNode[];
  vertical?: boolean;
  disabled?: boolean;
  loading?: boolean;
  arrows?: boolean;
  style?: {
    root?: StyleProp<ViewStyle>;
    scroll?: StyleProp<ViewStyle>;
    left?: StyleProp<ViewStyle>;
    right?: StyleProp<ViewStyle>;
  };
};

type GestureContext = {
  translateX: number;
  translateY: number;
};

export const Slider = ({
  total,
  index,
  setIndex,
  children,
  style,
  vertical = false,
  loading,
  disabled,
  arrows,
}: SliderProps) => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const {dims: contentDims, onLayout: onContentLayout} = useDims();

  const MAX_TRANS_X = -1 * ScreenWidth * (total - 1);

  const scrollTo = (val: number) => {
    if (vertical) {
      return;
    }

    let roundedIndex = Math.round(val / ScreenWidth);

    if (roundedIndex !== index) {
      // console.log(`Setting Index: ${roundedIndex}`);
      // console.log();
      setIndex(roundedIndex < 0 ? roundedIndex * -1 : roundedIndex);
    }
    translateX.value = withSpring(val, {
      duration: 1250,
    });
  };

  const endDecay: (i: number) => AnimationCallback = i => {
    'worklet';
    return (finished, current) => {
      'worklet';
      if (!finished) return;
      let minValue = 0;

      if (vertical) {
        // translateY.value = Math.round(i / ScreenHeight);
        return;
      }

      let roundedIndex = Math.round(translateX.value / ScreenWidth);
      let roundedPx = roundedIndex * ScreenWidth;

      if (translateX.value > minValue) {
        return runOnJS(scrollTo)(minValue);
      }

      if (translateX.value < MAX_TRANS_X) {
        return runOnJS(scrollTo)(MAX_TRANS_X);
      }

      if (roundedPx === translateX.value) return;

      runOnJS(scrollTo)(roundedPx);
    };
  };

  const onGesture = useAnimatedGestureHandler<
    PanGestureHandlerGestureEvent,
    GestureContext
  >(
    {
      onStart: (_, context) => {
        if (disabled) return;
        context.translateX = translateX.value;
        context.translateY = translateY.value;
      },
      onActive: (event, context) => {
        if (disabled) return;
        let baseValue = vertical ? event.translationY : event.translationX;
        let maxValue = vertical ? ScreenHeight : MAX_TRANS_X;
        let minValue = 0;
        let contextValue = vertical ? context.translateY : context.translateX;
        let value = baseValue + contextValue;

        // Pause translate x from going out of left bound
        if (value > minValue) {
          if (Math.floor(value) % 2 === 0) value = minValue;
          else value = minValue + 5;
        }

        // Shake view for 40 px past right bound
        if (value < maxValue) {
          if (Math.floor(value) % 2 === 0) value = maxValue;
          else value = maxValue - 5;
        }

        if (vertical) {
          // console.log(`Trans Y: ${Math.floor(value)}`);
          // console.log(``);
          translateY.value = value;
        } else {
          // console.log(`Trans X: ${Math.floor(value)}`);
          // console.log(``);
          translateX.value = value;
        }
      },
      onEnd: event => {
        if (disabled) return;
        if (vertical) {
          translateY.value = withDecay(
            {velocity: event.velocityY},
            endDecay(event.translationY),
          );
        } else {
          translateX.value = withDecay(
            {velocity: event.velocityX},
            endDecay(event.translationX),
          );
        }
      },
    },
    [vertical, MAX_TRANS_X, ScreenHeight, disabled],
  );

  const animStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {translateY: translateY.value},
        {translateX: translateX.value},
      ],
    };
  }, [translateX, translateY]);

  useEffect(() => {
    if (contentDims.width === 0) return;
  }, [contentDims.width]);

  useEffect(() => {
    if (vertical) return;
    scrollTo(index * -ScreenWidth);
  }, [index]);

  const addIndex = () => {
    if (index >= total - 1) {
      return;
    }

    setIndex(index + 1);
  };

  const removeIndex = () => {
    if (index <= 0) return;

    setIndex(index - 1);
  };

  const canBack = index > 0;
  const canNext = index < total - 1;

  return (
    <View
      style={[
        STYLES.width100,
        STYLES.overFlowHide,
        STYLES.height100,
        STYLES.relative,
        style?.root,
      ]}>
      <LoadingModal loading={loading} />

      {!disabled ? (
        <PanGestureHandler onGestureEvent={onGesture}>
          <Animated.View
            onLayout={onContentLayout}
            style={[
              STYLES.width100,
              STYLES.height100,
              STYLES.relative,
              vertical ? STYLES.flexCol : STYLES.flexRow,
              animStyle,
              style?.scroll,
            ]}>
            {children}
          </Animated.View>
        </PanGestureHandler>
      ) : (
        <Animated.View
          onLayout={onContentLayout}
          style={[
            STYLES.width100,
            STYLES.height100,
            STYLES.relative,
            vertical ? STYLES.flexCol : STYLES.flexRow,
            animStyle,
            style?.scroll,
          ]}>
          {children}
        </Animated.View>
      )}

      {arrows && canBack ? (
        <View
          style={[
            STYLES.absolute,
            STYLES.height100,
            STYLES.center,
            {top: 0, left: 0},
            style?.left,
          ]}>
          <HorizontalGradient
            style={[STYLES.ph25]}
            colors={[
              COLORS.secondary,
              COLORS.secondaryOpaque,
              COLORS.secondaryOpaque.substring(
                0,
                COLORS.secondaryOpaque.length - 2,
              ) + '00',
            ]}>
            <TapIcon
              opaque
              color={{active: 'white', inactive: 'white'}}
              name="left"
              onPress={removeIndex}
              size={STYLES.fs3.fontSize}
            />
          </HorizontalGradient>
        </View>
      ) : null}

      {arrows && canNext ? (
        <View
          style={[
            STYLES.absolute,
            STYLES.height100,

            STYLES.center,
            {top: 0, right: 0},
            style?.right,
          ]}>
          <HorizontalGradient
            style={[STYLES.ph25]}
            colors={[
              COLORS.secondaryOpaque.substring(
                0,
                COLORS.secondaryOpaque.length - 2,
              ) + '00',
              COLORS.secondaryOpaque,
              COLORS.secondary,
            ]}>
            <TapIcon
              opaque
              color={{active: 'white', inactive: 'white'}}
              name="right"
              onPress={addIndex}
              size={STYLES.fs3.fontSize}
            />
          </HorizontalGradient>
        </View>
      ) : null}
    </View>
  );
};
