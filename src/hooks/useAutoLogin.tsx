import {useEffect, useState} from 'react';
import {useUserStorage} from './useUserStorage';
import {useGetUser} from '../shared/hooks';
import {useUser} from '../providers';

export const useAutoLogin = () => {
  const {user, setUser} = useUser();
  const {getUserId} = useUserStorage();
  const [userId, setUserId] = useState<string | undefined>(undefined);
  const _user = useGetUser({userId});

  useEffect(() => {
    (async () => {
      let id = await getUserId();
      if (!id) return;
      setUserId(id);
    })();

    return () => {};
  }, []);

  useEffect(() => {
    const cleanUp = () => {};
    if (!_user) return cleanUp;
    if (user && user.userId === _user.userId) return cleanUp;

    setUser(_user);

    return cleanUp;
  }, [_user]);
};
