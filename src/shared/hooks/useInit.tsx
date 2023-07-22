import { useEffect } from "react";

export const useInit = (callback: () => void) => {
  useEffect(() => {
    callback();
  }, []);
};
