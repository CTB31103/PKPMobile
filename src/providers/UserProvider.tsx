import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import {IUser} from '../interfaces';
import {useAutoLogin, useUserStorage} from '../hooks';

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
  const {getUserId, setUserId} = useUserStorage();
  const [userContext, setUserContext] = useState<IUser | null>(null);

  useEffect(() => {
    (async () => {
      if (userContext === null) return;
      let storedId = await getUserId();
      if (storedId === userContext.userId) return;
      await setUserId(userContext.userId);
      console.log('Setting Local Id');
    })();
    return () => {};
  }, [userContext]);

  const setUser = (user: IUser | null) => setUserContext(user);
  const value = {
    user: userContext,
    setUser,
  };
  return <Provider value={value}>{children}</Provider>;
};
