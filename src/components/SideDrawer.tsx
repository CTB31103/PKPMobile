import {DrawerContentComponentProps} from '@react-navigation/drawer';
import {useEffect} from 'react';
import {Pressable, Text, View} from 'react-native';
import {stringify} from '../utils';
import {UserPhoto} from './UserPhoto';
import {COLORS, STYLES} from '../Styles';
import {MyIcon} from './Icons';

export const SideDrawer = ({
  descriptors,
  navigation,
}: DrawerContentComponentProps) => {
  // useEffect(() => {
  //   console.log('Drawer Mount');
  //   console.log(stringify(descriptors));
  // }, []);

  const toAccountInfo = () => {
    navigation.jumpTo('AccountInfo');
  };

  return (
    <View style={[STYLES.flexCol, STYLES.center, STYLES.pv10, STYLES.ph15]}>
      <UserPhoto size={2} />
      <SideDrawerOption text="Account Info" onPress={toAccountInfo} />
    </View>
  );
};

type SideDrawerOptionProps = {
  text: string;
  onPress?: () => void;
};

const SideDrawerOption = ({text, onPress}: SideDrawerOptionProps) => {
  return (
    <Pressable
      style={({pressed}) => [
        STYLES.width100,
        STYLES.border,
        STYLES.mv15,
        STYLES.pv10,
        {
          borderTopWidth: 0,
          borderLeftWidth: 0,
          borderRightWidth: 0,

          borderColor: pressed ? COLORS.primary : undefined,
        },
      ]}
      onPress={onPress}
      children={({pressed}) => (
        <View
          style={[
            STYLES.width100,
            STYLES.center,
            STYLES.flexRow,
            {
              justifyContent: 'space-between',
            },
          ]}>
          <Text
            style={[
              STYLES.fs2,
              pressed ? STYLES.colorPrimary : STYLES.colorSecondary,
              STYLES.bold,
            ]}>
            {text}
          </Text>
          <View>
            <MyIcon
              name="right"
              color={pressed ? COLORS.primary : COLORS.secondary}
            />
          </View>
        </View>
      )}
    />
  );
};
