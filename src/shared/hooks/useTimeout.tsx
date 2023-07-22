import { useRef } from "react";

export const useTimeout = (): [
  (cb: () => void, timeValue?: number) => void,
  () => void,
  () => void
] => {
  const callBack = useRef(() => {});
  const time = useRef(250);
  const timeout = useRef<NodeJS.Timeout | null>(null);

  const setTimeOut = (cb: () => void, timeValue: number = 250) => {
    callBack.current = cb;
    time.current = timeValue;
  };

  const runTimeout = () => {
    clear();
    timeout.current = setTimeout(() => {
      callBack.current();
      timeout.current = null;
    }, time.current);
  };

  const clear = () => {
    if (timeout.current == null) return;

    clearTimeout(timeout.current);
    timeout.current = null;
  };

  return [setTimeOut, runTimeout, clear];
};
