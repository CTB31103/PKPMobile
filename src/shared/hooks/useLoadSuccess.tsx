import { useState } from "react";

export const useLoadSuccess = (): [
  boolean,
  boolean,
  () => void,
  () => void,
  () => void
] => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const clear = () => {
    setLoading(false);
    setSuccess(false);
  };

  const load = () => {
    setLoading(true);
    setSuccess(false);
  };

  const successCall = () => {
    setSuccess(true);
    setLoading(false);
  };

  return [loading, success, clear, load, successCall];
};
