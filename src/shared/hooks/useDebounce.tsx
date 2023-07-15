import { useEffect, useRef } from "react";

export const useDebounce = (
  callBack: (ran?: number) => void,
  deps: any[],
  timeout: number = 300
) => {
  const ran = useRef(0);
  useEffect(() => {
    const interval = setTimeout(() => {
      callBack(ran.current);
      ran.current += 1;
    }, timeout);
    return () => {
      clearTimeout(interval);
    };
  }, deps);
};
