import { stringify } from "../utils";
import { useSocket } from "../../providers";
import { useEffect, useRef, useState } from "react";
import { useLog } from "./useLog";

export type UseSocketCallType = (
  dest: string,
  data: any,
  success: (...data: any[]) => void,
  error: (err: any) => void
) => void;

export const useSocketCall = (): UseSocketCallType => {
  const Log = useLog(true);
  const { socket } = useSocket();

  const successCb = useRef((...data: any[]) => {});
  const errorCb = useRef((err: any) => {});

  const ran = useRef(0);
  const [destination, setDestination] = useState("");
  const [data, setData] = useState<any | null>(null);

  const destSuccess = destination + ":success";
  const destFail = destination + ":fail";

  useEffect(() => {
    if (!data) return;
    runSocketCall();
  }, [stringify(data)]);

  useEffect(() => {
    if (!socket) return;

    socket.on(destSuccess, (...data) => {
      if (ran.current !== 0) return;
      successCb.current(...data);
      setData(null);
      ran.current += 1;
    });

    socket.on(destFail, (err) => {
      if (ran.current !== 0) return;
      errorCb.current(err);
      setData(null);
      ran.current += 1;
    });
  }, [socket, destination]);

  const setCallbacks = (
    dest: string,
    data: any,
    success: (data: any) => void,
    error: (err: any) => void
  ) => {
    successCb.current = success;
    errorCb.current = error;
    setData(data);
    setDestination(dest);
  };

  const runSocketCall = () => {
    if (!socket) return errorCb.current("No Connection");
    if (data === null) return;

    ran.current = 0;
    socket.emit(destination, data);
  };

  return setCallbacks;
};
