import { UseArrayReturnType, useArray } from "./useArray";
import { useSocketCall } from "./useSocketCall";
import { isEmpty, isOfType, stringify } from "../utils";
import { useEffect } from "react";
import { useLoadSuccess } from "./useLoadSuccess";
import { useLog } from "./useLog";

type UseServerArrayProps<T> = {
  dest: string;
  guard: T;
  data?: any;
  errCb?: (err: string) => void;
  logs?: boolean;
};

type UseServerArrayReturnType<T> = [...UseArrayReturnType<T>, boolean, boolean];

export function useServerArray<T extends Object>({
  dest,
  guard,
  data,
  errCb,
  logs,
}: UseServerArrayProps<T>): UseServerArrayReturnType<T> {
  const setSocket = useSocketCall();
  const Log = useLog(logs);
  const arrayState = useArray<T>();
  const [_array, arraySetters, _arrayChange, _arrayChangeReset] = arrayState;
  const [loading, success, clear, load, loadFinish] = useLoadSuccess();

  useEffect(() => {
    Log(`Getting Server Array`);
    if (isEmpty(data)) return Log(`Data is empty not sending call`);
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
      Log(`Server Returned: ${stringify(array)}`);
      if (!Array.isArray(array)) return errCb && errCb("Server is not array");
      if (array.length >= 1 && !isOfType<T>(array[0], guard))
        return errCb && errCb("Server is not right type");

      loadFinish();
      arraySetters.set(array);
    };

    const errorCall = (err: any) => {
      Log(`Server Returned Error: ${err}`);
      clear();
      if (errCb) errCb(err);
    };

    setSocket(dest, data, successCall, errorCall);
  };

  return [...arrayState, loading, success];
}
