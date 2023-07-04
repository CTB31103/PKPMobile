import {Text, View} from 'react-native';
import {SlideUpModal} from './SlideUpModal';
import {useSetHeader} from '../../hooks';
import {AddBankModalProps} from '../../navigation';

export const AddBankModal = ({navigation}: AddBankModalProps) => {
  const goBack = () => {
    navigation.goBack();
  };

  useSetHeader(
    {
      title: 'Add Bank Account',
      icon1: {
        name: 'close',
        hidden: false,
        onPress: goBack,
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
    50,
  );

  return (
    <SlideUpModal color="light">
      <Text>Add Bank Form</Text>
    </SlideUpModal>
  );
};
