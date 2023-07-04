import {useEffect} from 'react';
import {useUser} from '../../providers';
import {ICustomer, IMember, UserKind} from '../interfaces';

type UseMustBeUserKindProps = {
  kind?: UserKind;
  errCb?: () => void;
};

export const useMustBeUserKind = ({errCb, kind}: UseMustBeUserKindProps) => {
  const {user} = useUser();

  useEffect(() => {
    if (
      (kind && user?.userKind !== kind) ||
      user?.userKind !== UserKind.Member
    ) {
      errCb && errCb();
    }
  }, [user]);

  return {
    member: user as IMember,
    customer: user as ICustomer,
    user,
    isMember: user?.userKind === UserKind.Member,
  };
};
