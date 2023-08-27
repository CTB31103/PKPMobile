import {useEffect} from 'react';
import {useArray} from './useArray';
import {stringify} from '../utils';
import {useLog} from './useLog';

type UseSelectProps<T> = {
  selected?: T[];
  from?: T[];
  single?: boolean;
  logs?: boolean;
};

type UseSelectReturnType<T> = [
  T[],
  T[],
  (val: T) => void,
  () => void,
  number,
  number,
  (val: T[]) => void,
];

export const useSelect = <T,>({
  selected,
  from,
  single,
  logs,
}: UseSelectProps<T>): UseSelectReturnType<T> => {
  const Log = useLog(logs);
  const [allArray, setAllArray, allArrayChange] = useArray(from ?? []);
  const [selectArray, setSelectArray, allSelectChange] = useArray(
    selected ?? [],
  );

  useEffect(() => {
    if (!from) return;

    Log(`Root From Change`);
    Log(`${selected}`);

    from && setAllArray.set(from);
  }, [stringify(from)]);

  useEffect(() => {
    if (!selected) return;

    Log(`Root Selected Change`);
    Log(`${selected}`);

    setSelectArray.set(selected);
  }, [stringify(selected)]);

  const clearSelect = () => setSelectArray.set([]);

  const select = (val: T) => {
    let index = selectArray.findIndex(pc => stringify(pc) === stringify(val));

    if (single) {
      if (selectArray.length === 0) return setSelectArray.add(val);

      if (index !== -1) return setSelectArray.remove(index);

      return setSelectArray.update(0, val);
    }

    if (index === -1) return setSelectArray.add(val);
    else return setSelectArray.remove(index);
  };

  return [
    allArray,
    selectArray,
    select,
    clearSelect,
    allArrayChange,
    allSelectChange,
    setSelectArray.set,
  ];
};
