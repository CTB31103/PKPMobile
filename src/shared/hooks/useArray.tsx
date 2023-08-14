import { useRef } from "react";
import { useOnChange } from "./useOnChange";

export type UseArrayReturnType<T> = [
  T[],
  {
    setValidator: (callBack: (arr: T[], val: T) => boolean) => void;
    set: (val: T[]) => void;
    add: (val: T) => void;
    update: (index: number, val: T) => void;
    remove: (index: number) => void;
  },
  number,
  () => void
];

export function useArray<T>(initArr?: T[]): UseArrayReturnType<T> {
  const [array, setArray, arrayChange, resetArrayChange] = useOnChange<T[]>(
    initArr ?? []
  );
  const validator = useRef<(arr: T[], val: T) => boolean>(
    (arr: T[], val: T) => {
      return true;
    }
  );

  const setValidator = (callBack: (arr: T[], val: T) => boolean) => {
    validator.current = callBack;
  };

  const add = (val: T) => {
    let newArray = [...array];

    if (!validator.current(newArray, val)) return;

    newArray.push(val);
    setArray(newArray);
  };

  const update = (index: number, val: T) => {
    let newArray = [...array];

    if (index < 0 || index >= array.length) return;

    newArray[index] = val;
    setArray(newArray);
  };

  const remove = (index: number) => {
    let newArray = [...array];

    let exists = newArray.find((_, i) => i === index);

    if (!exists) return;

    newArray = newArray.filter((_, i) => i !== index);
    setArray(newArray);
  };

  const setters = {
    setValidator,
    set: setArray,
    add,
    update,
    remove,
  };

  return [array, setters, arrayChange, resetArrayChange];
}
