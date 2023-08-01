import {View} from 'react-native';
import {TextInp, TextInpProps} from './TextInp';

type NumberInputProps = Omit<
  Omit<Omit<Omit<TextInpProps, 'text'>, 'setText'>, 'large'>,
  'disableCapLock'
> & {
  number: number;
  setNumber: (val: number) => void;
};

export const NumberInput = ({
  number,
  setNumber,
  placeHolder,
}: NumberInputProps) => {
  const onChange = (val: string) => {
    if (val.includes('NaN') || val === 'Na' || val === 'N') return setNumber(0);
    if (Number.isNaN(Number(val))) return setNumber(0);

    let num = Math.round(Number(val));

    setNumber(num);
  };

  return (
    <TextInp
      placeHolder={placeHolder}
      text={number.toString()}
      setText={onChange}
    />
  );
};
