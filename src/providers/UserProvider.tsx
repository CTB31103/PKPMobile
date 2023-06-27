import React, {createContext, ReactNode, useContext, useState} from 'react';
import {IUser} from '../interfaces';

type UserContextType = {
  user: IUser | null;
  setUser: (user: IUser | null) => void;
};

type UserProviderProps = {
  children: ReactNode;
};

const UserContext = createContext<UserContextType>({
  setUser: user => {},
  user: null,
});
const {Provider} = UserContext;

export const useUser = () => {
  return useContext(UserContext);
};

export const UserProvider: React.FunctionComponent<UserProviderProps> = ({
  children,
}) => {
  const [userContext, setUserContext] = useState<IUser | null>(null);
  const setUser = (user: IUser | null) => setUserContext(user);
  const value = {
    user: userContext,
    setUser,
  };
  return <Provider value={value}>{children}</Provider>;
};
