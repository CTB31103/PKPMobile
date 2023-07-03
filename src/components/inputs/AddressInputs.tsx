import {View} from 'react-native';
import {OptionInput} from './OptionInput';
import {UseAddressValue} from '../../hooks';
import {TextInp} from './TextInp';

type AddressInputsProps = UseAddressValue & {};

export const AddressInputs = ({
  country,
  setCountry,
  countryOptions,
  state,
  setState,
  street,
  setStreet,
  city,
  setCity,
  zip,
  setZip,
}: AddressInputsProps) => {
  return (
    <View>
      <OptionInput
        placeHolder="Country"
        value={country}
        setValue={setCountry}
        options={countryOptions.map(val => ({
          key: val,
          value: val,
          text: val.toUpperCase(),
        }))}
      />
      <TextInp placeHolder="State" text={state} setText={setState} />
      <TextInp placeHolder="City" text={city} setText={setCity} />
      <TextInp placeHolder="Street" text={street} setText={setStreet} />
      <TextInp placeHolder="Zip" text={zip} setText={setZip} />
    </View>
  );
};
