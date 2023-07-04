import {Text, View} from 'react-native';
import {
  AddressInputs,
  CardInfoInput,
  CheckBox,
  OptionInput,
  TextInp,
} from '../inputs';
import {
  useAddCard,
  useErrorMessage,
  useRunAfter,
  useSuccess,
  useToast,
} from '../../hooks';
import {STYLES, ScreenHeight} from '../../Styles';
import {BorderButton} from '../buttons';
import {useUser} from '../../providers';
import {IMember, UserKind} from '../../interfaces';
import {Collapsable} from '../Collapsable';
import {TitleHeader} from '../separators/TitleHeader';

type AddCardFormProps = {
  goBack: () => void;
};

export const AddCardForm = ({goBack}: AddCardFormProps) => {
  const {user} = useUser();
  const isMember = user?.userKind === UserKind.Member;
  const member = user as IMember;
  const {
    currency,
    setCurrency,
    name,
    setName,
    addressFill,
    setAddressFill,
    defaultMethod,
    setDefaultMethod,
    setCardDetails,
    addressProps,
    submit,
    success,
    loading,
    currencyOptions,
    error,
  } = useAddCard();
  const {successMessage} = useToast();

  useErrorMessage({
    error,
    generateMessage: key => {
      if (key === 'currency') return 'Missing Currency';
      if (key === 'name') return 'Missig Name on Card';
      if (key === 'cardDetails') return 'Missing Card Details';
      if (key === 'country') return 'Missing Country';
      if (key === 'state') return 'Missing State';
      if (key === 'city') return 'Missing City';
      if (key === 'zip') return 'Missing Zip';
      if (key === 'street') return 'Missing Street';
      if (key === 'clientSecret')
        return 'Something went wrong on setup, Please Try Again later';
      if (key === 'user') return 'Must Be Logged In To Access';
      if (key === 'socket') return 'Connection Error';
      return '';
    },
  });

  const onSuccess = useRunAfter(goBack, () =>
    successMessage({
      title: 'Success',
      subTitle: 'Card Saved to Profile',
      props: {icon: {name: 'card', hidden: false}},
    }),
  );

  useSuccess(success, () => {
    if (!success) return;
    onSuccess();
  });

  return (
    <View>
      <CheckBox
        styles={{
          view: {
            marginTop: 20,
          },
        }}
        value={defaultMethod}
        onPress={() => setDefaultMethod(prev => !prev)}
        placeHolder="Set As Default"
      />
      <CardInfoInput setCardDetails={setCardDetails} />
      <TextInp placeHolder="Name on Card" text={name} setText={setName} />
      <OptionInput
        placeHolder="Currency"
        value={currency}
        setValue={setCurrency}
        options={currencyOptions.map(val => ({
          key: val,
          value: val,
          text: val.toUpperCase(),
        }))}
      />

      <TitleHeader
        styles={{
          root: {
            marginBottom: 0,
          },
        }}
        center
        title="Billing Info"
      />

      {isMember && member.billingAddress ? (
        <CheckBox
          styles={{
            view: [{marginTop: 20}],
          }}
          value={addressFill === 'Billing'}
          onPress={() =>
            setAddressFill(prev => (prev === 'Billing' ? 'New' : 'Billing'))
          }
          placeHolder="Use Billing Address"
        />
      ) : isMember ? (
        <CheckBox
          styles={{
            view: [{marginTop: 20}],
          }}
          value={addressFill === 'Main'}
          onPress={() =>
            setAddressFill(prev => (prev === 'Main' ? 'New' : 'Main'))
          }
          placeHolder="Use Main Address"
        />
      ) : null}

      <Collapsable open={addressFill === 'New'}>
        <AddressInputs {...addressProps} />
      </Collapsable>

      <BorderButton
        styles={{
          both: {
            root: [STYLES.mv15],
          },
        }}
        loading={loading}
        text={'Save Card'}
        onPress={submit}
      />
      <View
        style={[
          {
            height: ScreenHeight / 4,
          },
        ]}
      />
    </View>
  );
};
