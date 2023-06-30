import {useEffect} from 'react';
import {Text, View} from 'react-native';
import {ToastConfigParams} from 'react-native-toast-message';

import {stringify} from '../../utils';
import {STYLES, ScreenHeight} from '../../Styles';
import {TapIcon} from '../Icons';
import {HeaderIconProps} from '../../providers';

export type SuccessToastProps = {
  icon?: HeaderIconProps;
};

export const SuccessToast = (props: ToastConfigParams<SuccessToastProps>) => {
  const icon = props.props.icon;
  const showIcon = icon !== undefined && !icon.hidden;

  return (
    <View
      style={[
        STYLES.bgWhite,
        STYLES.border,
        STYLES.flex,
        STYLES.flexRow,
        STYLES.rad10,
        {
          borderWidth: 3,
          width: '90%',
          height: ScreenHeight / 12,
        },
      ]}>
      <View
        style={[
          STYLES.bgPrimary,
          STYLES.height100,
          {
            width: showIcon ? '10%' : '5%',
            borderTopStartRadius: 6,
            borderBottomLeftRadius: 6,
          },
        ]}>
        {showIcon ? (
          <TapIcon
            size={icon.size ?? STYLES.fs2.fontSize}
            name={icon.name}
            onPress={icon.onPress ? icon.onPress : () => {}}
            color={{
              active: icon.activeColor ?? 'white',
              inactive: icon.inactiveColor ?? 'white',
            }}
          />
        ) : null}
      </View>
      <View
        style={[
          STYLES.height100,
          STYLES.center,
          STYLES.flex,
          STYLES.flexCol,

          {
            alignItems: 'flex-start',
            paddingLeft: 10,
          },
        ]}>
        <Text style={[STYLES.colorSecondary, STYLES.bold, STYLES.fs2]}>
          {props.text1}
        </Text>
        {props.text2 ? (
          <Text
            style={[
              STYLES.colorSecondary,
              STYLES.fs1,
              {
                paddingLeft: 5,
              },
            ]}>
            {props.text2}
          </Text>
        ) : null}
      </View>
      <View
        style={[
          STYLES.center,
          {
            width: '10%',
          },
        ]}>
        <TapIcon
          size={STYLES.fs1.fontSize}
          name="close"
          onPress={props.hide}
          color={{
            active: 'teritiary',
            inactive: 'secondary',
          }}
        />
      </View>
    </View>
  );
};
