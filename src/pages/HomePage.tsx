import {StyleSheet, Text, View} from 'react-native';
import React, {useEffect} from 'react';

import {STYLES} from '../Styles';
import {useSetHeader} from '../hooks';
import {stringify} from '../utils';
import {useUser} from '../providers';

export const HomePage = () => {
  useSetHeader({
    title: 'Pakapala',
    icon1: {
      name: 'menue',
      hidden: false,
      onPress: () => {
        console.log('Menue Icon');
      },
    },
    // icon2: {
    //   name: 'menue',
    //   hidden: false,
    //   onPress: () => {
    //     console.log('Menue Icon');
    //   },
    // },
    // icon3: {
    //   name: 'calendar',
    //   hidden: false,
    //   onPress: () => {
    //     console.log('Calendar Icon');
    //   },
    // },
    icon4: {
      name: 'calendar',
      hidden: false,
      onPress: () => {
        console.log('Calendar Icon');
      },
    },
  });
  const {user} = useUser();

  return (
    <View style={[STYLES.page, STYLES.ph30, STYLES.bgLight]}>
      <Text>{stringify(user)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({});
