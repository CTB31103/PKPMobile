import { useState } from "react";
import { stringify } from "../utils";

type UseQueueProps<T> = {
  maxLength?: number;
  reverse?: boolean;
};

type UseQueueResponse<T> = {
  queue: T[];
  add: (val: T) => void;
  remove: (atIndex?: number) => T | undefined;
  removeValue: (badVal: T) => T | undefined;
};

export function useQueue<T>(props?: UseQueueProps<T>): UseQueueResponse<T> {
  const [queue, setQueue] = useState<T[]>([]);

  const maxLength = props?.maxLength ?? 5;

  const add = (val: T) => {
    if (isFull()) remove();

    setQueue((prev) => (props?.reverse ? [val, ...prev] : [...prev, val]));
  };

  const isFull = () => {
    if (queue.length === maxLength) return false;
  };

  const isEmpty = () => {
    if (queue.length === 0) return true;
    return false;
  };

  const remove = (atIndex?: number) => {
    if (isEmpty()) return;
    const value = queue[atIndex ?? props?.reverse ? queue.length - 1 : 0];
    const filterd = queue.filter((val, index) =>
      index !== atIndex ?? props?.reverse ? queue.length - 1 : 0
    );
    setQueue(filterd);
    return value;
  };

  const removeValue = (badVal: T) => {
    if (isEmpty()) return;

    const foundIndex = queue.findIndex(
      (val, ind) => stringify(val) == stringify(badVal)
    );
    return remove(foundIndex);
  };

  return {
    queue,
    add,
    remove,
    removeValue,
  };
}
