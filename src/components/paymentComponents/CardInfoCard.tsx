import {ReactNode, useEffect, useState} from 'react';
import {Animated, Pressable, Text, View, ViewStyle} from 'react-native';
import {STYLES, ScreenHeight, ScreenWidth} from '../../Styles';
import {colorFormatter, stringify} from '../../utils';
import {useDims} from '../../hooks';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type CardInfoCardProps = {
  children: ReactNode;
  color?: string;
  onPress?: () => void;
  isDefault?: boolean;
  y?: Animated.Value;
  x?: Animated.Value;
  index: number;
  containerHeight?: number;
};

const cardHeight = (ScreenHeight / 20) * 4.5;
const cardWidth = (ScreenWidth / 12) * 10;
const marginX = ScreenWidth / 12;

export const CardInfoCard = ({
  children,
  color,
  onPress,
  isDefault,
  index,
  y,
  x,
  containerHeight,
}: CardInfoCardProps) => {
  const {dims: cardDims, onLayout} = useDims();
  const usingHeight = cardDims.height + 40;
  const usingWidth = ScreenWidth;
  const position = y
    ? Animated.subtract(index * usingHeight, y)
    : x
    ? Animated.subtract(index * usingWidth, x)
    : undefined;

  const isDisappearing = x ? -usingWidth : -usingHeight;
  const isTop = 0;
  const isBottom = x
    ? usingWidth - 100
    : containerHeight
    ? containerHeight - usingHeight
    : ScreenHeight * 0.9 - usingHeight;
  const isAppearing = x
    ? usingWidth
    : containerHeight
    ? containerHeight
    : ScreenHeight * 0.9;

  const scale = position
    ? position.interpolate({
        inputRange: [isDisappearing, isTop, isBottom, isAppearing],
        outputRange: [0.75, 1, 1, 0.75],
        extrapolate: 'clamp',
      })
    : undefined;
  const opacity = position
    ? position.interpolate({
        inputRange: [isDisappearing, isTop, isBottom, isAppearing],
        outputRange: [0, 1, 1, x ? 1 : 0],
      })
    : undefined;
  const translateY = y
    ? Animated.add(
        y,
        y.interpolate({
          inputRange: [0, 0.000000001 + usingHeight * index],
          outputRange: [0, usingHeight * -index],
          extrapolateRight: 'clamp',
        }),
      )
    : undefined;
  const translateX = x
    ? Animated.add(
        x,
        x.interpolate({
          inputRange: [0, 0.000000001 + usingWidth * index],
          outputRange: [0, usingWidth * -index],
          extrapolateRight: 'clamp',
        }),
      )
    : undefined;

  const start = ScreenWidth * (index - 1);
  const sixth = start + ScreenWidth / 6;
  const end = start + ScreenWidth;
  const fiveSixths = end - ScreenWidth / 6;

  const pressTranslate =
    x && index !== 0
      ? x.interpolate({
          inputRange: [sixth, fiveSixths],
          outputRange: [-125, 0],
          extrapolate: 'clamp',
        })
      : undefined;

  const transform = scale
    ? translateY
      ? [
          {translateY},
          {
            scale,
          },
        ]
      : translateX
      ? [
          {
            translateX,
          },
          {
            scale,
          },
        ]
      : []
    : [];

  return (
    <Animated.View
      style={[
        y ? STYLES.mv15 : undefined,
        {
          opacity,
          transform,
        },
      ]}>
      <View
        style={[
          {
            width: ScreenWidth,
          },
        ]}>
        <Animated.View
          style={[
            STYLES.center,
            pressTranslate
              ? {
                  transform: [{translateX: pressTranslate}],
                }
              : null,
          ]}>
          {isDefault ? (
            <View style={[STYLES.center, {marginBottom: 10}]}>
              <View
                style={[
                  STYLES.rad15,
                  STYLES.bgPrimary,
                  STYLES.ph15,
                  STYLES.pv5,
                ]}>
                <Text style={[STYLES.fs1, STYLES.colorWhite]}>Default</Text>
              </View>
            </View>
          ) : null}
          <View
            style={[
              STYLES.bgWhite,

              STYLES.rad20,
              STYLES.shadow1,
              {
                width: cardWidth,
                height: cardHeight,
              },
            ]}>
            <Pressable
              onPress={onPress}
              onLayout={onLayout}
              style={({pressed}) => [
                STYLES.width100,
                STYLES.height100,
                STYLES.pv15,
                STYLES.ph15,
                STYLES.rad20,

                {
                  backgroundColor: color ? colorFormatter(color) : undefined,
                  opacity: onPress && pressed ? 0.75 : undefined,
                },
              ]}>
              {children}
            </Pressable>
          </View>
        </Animated.View>
      </View>
    </Animated.View>
  );
};
