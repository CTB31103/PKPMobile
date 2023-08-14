import { useEffect, useState } from "react";

import { useOnChange } from "./useOnChange";
import { useSocketCall } from "./useSocketCall";
import { IUser } from "../interfaces";

type UseGetUsersProps = {
  userIds: string[];
  onSocketError?: (err: string) => void;
};

export const useGetUsers = ({ userIds, onSocketError }: UseGetUsersProps) => {
  const usersProps = useOnChange<IUser[]>([]);
  const [users, setUsers] = usersProps;

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const setSocket = useSocketCall();

  useEffect(() => {
    getUsers();
  }, [userIds]);

  const getUsers = () => {
    if (isUpdated()) {
      return;
    }

    setLoading(true);
    setSuccess(false);

    setSocket(
      "users:get",
      { userIds },
      (data) => {
        setUsers(data);
        setLoading(false);
        setSuccess(true);
      },
      (err) => {
        onSocketError && onSocketError(err);
        setLoading(false);
        setSuccess(false);
      }
    );
  };

  const isUpdated = () => {
    let needToFind = userIds.length;
    let found = 0;
    for (let user of users) {
      if (userIds.includes(user.userId)) found++;
    }

    if (found !== needToFind) return false;

    return true;
  };

  return [usersProps, loading, success];
};
