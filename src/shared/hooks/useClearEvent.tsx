import { useEvent } from "../../providers";
import { useEffect } from "react";

export const useClearEvent = () => {
  const { setEvent } = useEvent();
  useEffect(() => {
    setEvent(undefined);
  }, []);
};
