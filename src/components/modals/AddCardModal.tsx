import {ScrollView, Text, View} from 'react-native';
import {SlideUpModal} from './SlideUpModal';
import {useSetHeader} from '../../hooks';
import {AddCardModalProps} from '../../navigation';
import {STYLES} from '../../Styles';
import React from 'react';
import {AddCardForm} from '../AddCardForm';

export const AddCardModal = ({navigation}: AddCardModalProps) => {
  useSetHeader(
    {
      title: 'Add Card',
      icon1: {
        name: 'close',
        hidden: false,
        onPress: () => {
          navigation.goBack();
        },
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
    },
    [],
  );

  return (
    <SlideUpModal color="light">
      <ScrollView style={[STYLES.page, STYLES.ph30]}>
        <AddCardForm />
      </ScrollView>
    </SlideUpModal>
  );
};
