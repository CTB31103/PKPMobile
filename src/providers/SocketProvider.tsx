import {ReactNode, createContext, useContext, useEffect, useState} from 'react';
import io, {Socket} from 'socket.io-client';

type SocketContextType = {
  socket: Socket | null;
  setSocket: (socket: Socket | null) => void;
};
type SocketProviderProps = {
  children?: ReactNode;
};

const API_URL = 'http://localhost:5050';

const SocketContext = createContext<SocketContextType>({
  socket: null,
  setSocket: s => {},
});

const {Provider} = SocketContext;

export const useSocket = () => {
  return useContext(SocketContext);
};

export const SocketProvider = ({children}: SocketProviderProps) => {
  const [socketContext, setSocketContext] = useState<Socket | null>(null);

  useEffect(() => {
    connect();
    return () => disconnect();
  }, []);

  const connect = () => {
    if (socketContext) return;
    const _socket = io(API_URL);
    _socket.connect();
    setSocket(_socket);
  };

  const disconnect = () => {
    if (!socketContext) return;
    socketContext.disconnect();
    setSocketContext(null);
  };

  const setSocket = (socket: Socket | null) => setSocketContext(socket);
  const value: SocketContextType = {
    setSocket,
    socket: socketContext,
  };
  return <Provider value={value}>{children}</Provider>;
};
