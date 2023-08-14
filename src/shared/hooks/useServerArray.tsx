import { UseArrayReturnType, useArray } from "./useArray";
import { useSocketCall } from "./useSocketCall";
import { isEmpty, isOfType, stringify } from "../utils";
import { useEffect } from "react";
import { useLoadSuccess } from "./useLoadSuccess";

type UseServerArrayProps<T> = {
  dest: string;
  guard: T;
  data?: any;
  errCb?: (err: string) => void;
};

type UseServerArrayReturnType<T> = [...UseArrayReturnType<T>, boolean, boolean];

export function useServerArray<T extends Object>({
  dest,
  guard,
  data,
  errCb,
}: UseServerArrayProps<T>): UseServerArrayReturnType<T> {
  const setSocket = useSocketCall();

  const arrayState = useArray<T>();
  const [_array, arraySetters, _arrayChange, _arrayChangeReset] = arrayState;
  const [loading, success, clear, load, loadFinish] = useLoadSuccess();

  useEffect(() => {
    getArray();
  }, [stringify(data)]);

  const validData = () => {
    if (isEmpty(data)) return false;
    for (let key in data) {
      if (isEmpty(key)) return false;
    }
    return true;
  };

  const getArray = () => {
    clear();

    if (!validData()) return;

    load();

    const successCall = (array: T[]) => {
      if (!Array.isArray(array)) return errCb && errCb("Server is not array");
      if (array.length >= 1 && !isOfType<T>(array[0], guard))
        return errCb && errCb("Server is not right type");

      loadFinish();
      arraySetters.set(array);
    };

    const errorCall = (err: any) => {
      clear();
      if (errCb) errCb(err);
    };

    setSocket(dest, data, successCall, errorCall);
  };

  return [...arrayState, loading, success];
}
