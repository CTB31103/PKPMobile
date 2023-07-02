import {Text, View} from 'react-native';

import {
  CardField,
  CardFieldInput,
  CardForm,
  CardFormView,
} from '@stripe/stripe-react-native';
import {STYLES} from '../../Styles';
import {colorFormatter} from '../../utils';
import {useOpen} from '../../hooks';

type CardInfoInputProps = {};

export const CardInfoInput = ({}: CardInfoInputProps) => {
  const {isOpen, open, close} = useOpen();

  return (
    <View
      style={[
        STYLES.mv10,
        {
          minHeight: STYLES.fs2.fontSize * 3.5,
        },
      ]}>
      <Text
        style={[
          STYLES.fs1,
          STYLES.colorSecondary,
          {marginBottom: 5, paddingLeft: 5},
        ]}>
        Credit/Debit Info
      </Text>
      <CardField
        onFocus={open}
        onBlur={close}
        style={[
          STYLES.flex,
          STYLES.border,
          STYLES.rad10,
          {
            borderColor: colorFormatter(isOpen ? 'primary' : undefined),
          },
        ]}
        cardStyle={{
          textColor: colorFormatter(isOpen ? 'primary' : 'secondary'),
          fontSize: STYLES.fs2.fontSize,
          placeholderColor: colorFormatter(isOpen ? 'primary' : 'secondary'),
        }}
      />
    </View>
  );
};
