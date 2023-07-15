import { useEffect } from "react";
import { useUser } from "../../providers";
import { ICustomer, IMember, UserKind } from "../interfaces";

type UseMustBeUserKindProps = {
  kind?: UserKind;
  errCb?: () => void;
};

export const useMustBeUserKind = ({ errCb, kind }: UseMustBeUserKindProps) => {
  const { user } = useUser();

  useEffect(() => {
    const _timeout = setTimeout(() => {
      if (
        (kind && user?.userKind !== kind) ||
        user?.userKind !== UserKind.Member
      ) {
        errCb && errCb();
      }
    }, 500);
    return () => {
      clearTimeout(_timeout);
    };
  }, [user]);

  return {
    member: user as IMember,
    customer: user as ICustomer,
    user,
    isMember: user?.userKind === UserKind.Member,
  };
};
