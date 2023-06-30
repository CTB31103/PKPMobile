import {StyleSheet, Text, View} from 'react-native';
import React, {useEffect} from 'react';
import {useDrawerStatus} from '@react-navigation/drawer';

import {STYLES} from '../Styles';
import {useSetHeader} from '../hooks';
import {stringify} from '../utils';
import {useUser} from '../providers';
import {HomeProps} from '../navigation';

export const HomePage = ({navigation, route}: HomeProps) => {
  const drawerStatus = useDrawerStatus();
  const isOpen = drawerStatus === 'open';
  const {user} = useUser();

  useSetHeader(
    {
      title: 'Pakapala',
      icon1: {
        name: isOpen ? 'close' : 'menue',
        hidden: false,
        onPress: () => {
          navigation.toggleDrawer();
        },
      },

      icon4: {
        name: 'calendar',
        hidden: false,
        onPress: () => {
          console.log('Calendar Icon');
        },
      },
    },
    [isOpen],
  );

  return (
    <View style={[STYLES.page, STYLES.ph30, STYLES.bgLight]}>
      <Text>{stringify(user)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({});
