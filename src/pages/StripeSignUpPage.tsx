import {ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useEffect} from 'react';
import {STYLES} from '../Styles';
import {StripeSignUpProps} from '../navigation';
import {StripeSignUpForm} from '../components';
import {useHeader} from '../providers';

export const StripeSignUpPage = ({navigation}: StripeSignUpProps) => {
  const {setHeader} = useHeader();

  useEffect(() => {
    setUpHeader();
  }, []);

  const setUpHeader = () => {
    setHeader({
      title: 'Sign Up',
      icon1: {
        hidden: true,
      },
      icon2: {
        hidden: true,
      },
      icon3: {
        hidden: true,
      },
      icon4: {
        hidden: true,
      },
    });
  };

  const toProfile = () => {
    navigation.navigate('Drawer', {
      screen: 'Home',
    });
  };

  return (
    <ScrollView style={[STYLES.page, STYLES.ph30, STYLES.bgLight]}>
      <StripeSignUpForm toProfile={toProfile} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({});
