import {ScrollView, Text, View} from 'react-native';
import {SlideUpModal} from './SlideUpModal';
import {useSetHeader} from '../../hooks';
import {AddBankModalProps} from '../../navigation';
import {AddBankForm} from '../forms';
import {STYLES} from '../../Styles';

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
      <ScrollView style={[STYLES.ph30]}>
        <AddBankForm goBack={goBack} />
      </ScrollView>
    </SlideUpModal>
  );
};
