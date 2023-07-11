import {Text, View} from 'react-native';
import {
  useAddBank,
  useErrorMessage,
  useRunAfter,
  useSuccess,
  useToast,
} from '../../hooks';
import {OptionInput, TextInp} from '../inputs';
import {BorderButton} from '../buttons';

type AddBankFormProps = {
  goBack: () => void;
};

export const AddBankForm = ({goBack}: AddBankFormProps) => {
  const {
    accountNumber,
    setAccountNumber,
    routingNumber,
    setRoutingNumber,
    currency,
    setCurrency,
    country,
    setCountry,
    countryOptions,
    name,
    setName,
    type,
    typeOptions,
    setType,
    currencyOptions,

    submit,
    error,
    loading,
    success,
  } = useAddBank();
  const {successMessage} = useToast();

  useErrorMessage({
    error,
    generateMessage: key => {
      if (key === 'accountNumber') return 'Missing Account Number';
      if (key === 'routingNumber') return 'Missing Routing Number';
      if (key === 'currency') return 'Missing Currency';
      if (key === 'country') return 'Missing Country';
      if (key === 'name') return 'Missing Account Holder Name';
      if (key === 'user') return 'Must be Logged In';
      if (key === 'member') return 'Must Sign up as a Member to access';
      if (key === 'type') return 'Missing Account Type';
      if (key === 'socket') return 'Connection Error... Please try again later';

      return '';
    },
  });

  const onSuccess = useRunAfter(goBack, () =>
    successMessage({
      title: 'Success',
      subTitle: 'Bank Saved to Profile',
      props: {icon: {name: 'bank', hidden: false}},
    }),
  );

  useSuccess(success, () => {
    if (!success) return;
    onSuccess();
  });

  return (
    <View style={[]}>
      <TextInp
        placeHolder="Account Holder Name"
        text={name}
        setText={setName}
      />

      <TextInp
        placeHolder="Routing Number"
        text={routingNumber}
        setText={setRoutingNumber}
      />
      <TextInp
        placeHolder="Account Number"
        text={accountNumber}
        setText={setAccountNumber}
      />
      <OptionInput
        placeHolder="Account Type"
        options={typeOptions.map(val => ({
          key: val,
          value: val,
          text: val.toUpperCase(),
        }))}
        value={type}
        setValue={val => setType(val as 'Company' | 'Individual')}
      />
      <OptionInput
        placeHolder="Bank Currency"
        options={currencyOptions.map(val => ({
          key: val,
          value: val,
          text: val.toUpperCase(),
        }))}
        value={currency}
        setValue={setCurrency}
      />
      <OptionInput
        placeHolder="Bank Country"
        options={countryOptions.map(val => ({
          key: val,
          value: val,
          text: val.toUpperCase(),
        }))}
        value={country}
        setValue={setCountry}
      />
      <BorderButton text="Save Bank" loading={loading} onPress={submit} />
    </View>
  );
};
