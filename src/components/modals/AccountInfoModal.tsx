import {Animated, Text, View} from 'react-native';
import {STYLES, ScreenHeight, ScreenWidth} from '../../Styles';
import {TouchText} from '../TouchText';
import {Separator} from '../separators/Separator';
import {AccountInfoModalProps} from '../../navigation';
import {useCardAnimation} from '@react-navigation/stack';
import {interpolate} from 'react-native-reanimated';
import {SlideUpModal} from './SlideUpModal';

export const AccountInfoModal = ({navigation}: AccountInfoModalProps) => {
  const leave = () => {
    navigation.goBack();
    navigation.goBack();
  };

  const cancel = () => {
    navigation.goBack();
  };
  return (
    <SlideUpModal styles={STYLES.center}>
      <View
        style={[
          STYLES.bgLight,
          STYLES.flexCol,
          STYLES.center,
          STYLES.rad15,
          STYLES.ph30,
          STYLES.pv15,
          {
            width: ScreenWidth - 120,
          },
        ]}>
        <Text style={[STYLES.bold, STYLES.fs3, STYLES.colorSecondary]}>
          Warning
        </Text>
        <View style={[STYLES.mv30, STYLES.center]}>
          <Text
            style={[
              STYLES.fs2,
              STYLES.textCenter,
              STYLES.colorSecondaryOpaque,
            ]}>
            You Have Unsaved Changes
          </Text>
          <Text
            style={[
              STYLES.fs2,
              STYLES.textCenter,
              STYLES.colorSecondaryOpaque,
            ]}>
            Are you sure you want to leave
          </Text>
        </View>

        <View style={[STYLES.width100, STYLES.flexCol]}>
          <Separator opaque />
          <View
            style={[
              STYLES.flexRow,
              // STYLES.center,
              // STYLES.bgPrimary,
              STYLES.width100,
              {justifyContent: 'space-between'},
            ]}>
            <TouchText
              colors={{
                inactive: 'secondary',
                active: 'teritiary',
              }}
              styles={{
                press: {
                  // marginRight: 20,
                },
                text: {
                  ...STYLES.bold,
                },
              }}
              onPress={cancel}
              text="Cancel"
            />
            <TouchText
              colors={{
                inactive: 'secondary',
                active: 'primary',
              }}
              onPress={leave}
              styles={{
                press: {
                  // marginRight: 20,
                },
                text: {
                  ...STYLES.bold,
                },
              }}
              text="Leave"
            />
          </View>
        </View>
      </View>
      <View style={[{height: ScreenHeight / 6}]} />
    </SlideUpModal>
  );
};
