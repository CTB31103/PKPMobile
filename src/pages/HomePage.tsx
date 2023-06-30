import {StyleSheet, Text, View} from 'react-native';
import React, {useEffect} from 'react';

import {STYLES} from '../Styles';
import {useOpen, useSetHeader} from '../hooks';
import {stringify} from '../utils';
import {useUser} from '../providers';
import {HomeProps} from '../navigation';

export const HomePage = ({navigation, route}: HomeProps) => {
  const {isOpen, toggle} = useOpen();
  useSetHeader(
    {
      title: 'Pakapala',
      icon1: {
        name: isOpen ? 'close' : 'menue',
        hidden: false,
        onPress: () => {
          navigation.toggleDrawer();
          toggle();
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
  const {user} = useUser();

  return (
    <View style={[STYLES.page, STYLES.ph30, STYLES.bgLight]}>
      <Text>{stringify(user)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({});
