import { useSelect } from "./useSelect";

type UseSelectSingleProps<T> = {
  selected?: T;
  from?: T[];
  logs?: boolean;
};
type UseSelectSingleReturnType<T> = [
  T[],
  T | undefined,
  (val: T) => void,
  () => void,
  number,
  number
];

/**
 * Returns in order
 * all array, single selected, select func, clear select func, all array change, select change
 */
export const useSelectSingle = <T,>({
  selected,
  from,
  logs,
}: UseSelectSingleProps<T>): UseSelectSingleReturnType<T> => {
  const selectProps = useSelect({
    single: true,
    selected: selected ? [selected] : [],
    from,
    logs,
  });

  const [all, selectArr, select, clearSelect, allChange, selectChange] =
    selectProps;

  const selectedSingle = selectArr.length > 0 ? selectArr[0] : undefined;

  return [all, selectedSingle, select, clearSelect, allChange, selectChange];
};
