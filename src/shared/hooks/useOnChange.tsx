import { useState } from "react";

export type UseOnChangeValue<T> = [T, (v: T) => void, number, () => void];

export function useOnChange<T>(
  initValue: T,
  logs: boolean = false
): UseOnChangeValue<T> {
  const [state, setState] = useState<T>(initValue);
  const [changed, setChanged] = useState(0);

  const reset = () => {
    setChanged(0);
  };

  const change = (value: T) => {
    if (logs) {
      console.log(`Log Value Change`);
      console.log(``);
    }
    setState(value);
    setChanged((prev) => prev + 1);
  };

  return [state, change, changed, reset];
}
