import {StyleSheet, Text, View} from 'react-native';
import React from 'react';

import {STYLES, ScreenWidth} from '../Styles';
import {TapIcon} from './Icons';
import {Separator} from './separators/Separator';
import {sentanceShortener} from '../utils';
import {HeaderIconProps, useHeader} from '../providers';

const HeaderIcon = ({
  hidden,
  name,
  activeColor,
  inactiveColor,
  size,
  onPress,
}: HeaderIconProps) => {
  return (
    <View style={[hidden ? STYLES.hidden : undefined]}>
      <TapIcon
        disabled={hidden}
        onPress={onPress ? onPress : () => {}}
        color={{
          active: activeColor ?? 'primary',
          inactive: inactiveColor ?? 'secondary',
        }}
        size={size}
        name={name}
      />
    </View>
  );
};

export function Header() {
  const {icon1, icon2, icon3, icon4, title, subTitle, showHeader} = useHeader();
  if (!showHeader) return null;
  return (
    <View
      style={[
        STYLES.flexCol,
        STYLES.bgLight,
        STYLES.pv15,
        STYLES.ph30,
        {paddingBottom: 0},
      ]}>
      <View
        style={[
          STYLES.flexRow,
          STYLES.width100,
          STYLES.center,
          {
            justifyContent: 'space-between',
          },
        ]}>
        <View style={[STYLES.center, STYLES.height100, STYLES.flexRow]}>
          <HeaderIcon {...icon1} />
          {/* <View style={[STYLES.ph5]} /> */}
          <HeaderIcon {...icon2} />
        </View>
        <View
          style={[
            STYLES.center,
            STYLES.flexCol,
            STYLES.center,
            {
              flexGrow: 2,
              width: ScreenWidth / 2,
            },
          ]}>
          <Text
            style={[
              STYLES.bold,
              STYLES.fs3,
              STYLES.colorSecondary,
              STYLES.textCenter,
            ]}>
            {title.length > 20 ? sentanceShortener(title) : title}
          </Text>
          {subTitle.length > 0 && (
            <Text
              style={[
                STYLES.bold,
                STYLES.fs1,
                STYLES.colorSecondary,
                STYLES.textCenter,
              ]}>
              {subTitle}
            </Text>
          )}
        </View>
        <View style={[STYLES.center, STYLES.height100, STYLES.flexRow]}>
          <HeaderIcon {...icon3} />
          {/* <View style={[STYLES.ph5]} /> */}
          <HeaderIcon {...icon4} />
        </View>
      </View>
      <Separator
        style={{
          marginBottom: 0,
        }}
        opaque
      />
    </View>
  );
}

const styles = StyleSheet.create({});
