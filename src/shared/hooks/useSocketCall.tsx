import {stringify} from '../utils';
import {useSocket} from '../../providers';
import {useEffect, useRef, useState} from 'react';

export const useSocketCall = (): ((
  dest: string,
  data: any,
  success: (data: any) => void,
  error: (err: any) => void,
) => void) => {
  const {socket} = useSocket();

  const successCb = useRef((data: any) => {});
  const errorCb = useRef((err: any) => {});

  const [destination, setDestination] = useState('');
  const [data, setData] = useState<any | null>(null);

  const destSuccess = destination + ':success';
  const destFail = destination + ':fail';

  useEffect(() => {
    if (!data) return;
    runSocketCall();
  }, [stringify(data)]);

  useEffect(() => {
    if (!socket) return;

    socket.on(destSuccess, data => {
      successCb.current(data);
      setData(null);
    });

    socket.on(destFail, err => {
      errorCb.current(err);
      setData(null);
    });
  }, [socket, destination]);

  const setCallbacks = (
    dest: string,
    data: any,
    success: (data: any) => void,
    error: (err: any) => void,
  ) => {
    successCb.current = success;
    errorCb.current = error;
    setData(data);
    setDestination(dest);
  };

  const runSocketCall = () => {
    if (!socket) return errorCb.current('No Connection');

    socket.emit(destination, data);
  };

  return setCallbacks;
};
