import {useEffect, useState} from 'react';
import {IUser} from '../interfaces';
import {useSocket} from '../../providers';

type UseGetUserProps = {
  userId?: string;
  errorCb?: (msg: string) => void;
};

export const useGetUser = ({userId, errorCb}: UseGetUserProps) => {
  const {socket} = useSocket();
  const [user, setUser] = useState<IUser | undefined>(undefined);

  useEffect(() => {
    getUser();
  }, [userId, socket]);

  useEffect(() => {
    if (!socket) return;

    socket.on('user:get:success', user => {
      setUser(user);
    });

    socket.on('user:get:fail', msg => {
      setUser(undefined);
      if (errorCb) errorCb(msg);
    });
  }, [socket]);

  const getUser = () => {
    if (user && userId === user.userId) return;
    if (userId) return getUserById();
  };

  const getUserById = () => {
    if (!userId) return;
    if (!socket) return;
    const data = {
      userId,
    };

    socket.emit('user:get', data);
  };

  return user;
};
