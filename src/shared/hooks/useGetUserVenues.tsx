import { IVenue, UserKind } from "../interfaces";
import { useGetVenues } from "./useGetVenues";
import { useMustBeUserKind } from "./useMustUserKind";
import { UseOnChangeValue } from "./useOnChange";

type UseGetUserVenuesProps = {
  onSocketError?: (err: string) => void;
};

export const useGetUserVenues = (
  props?: UseGetUserVenuesProps
): [UseOnChangeValue<IVenue[]>, boolean, boolean] => {
  const { isMember, member } = useMustBeUserKind({ kind: UserKind.Member });
  const [venues, loading, success] = useGetVenues({
    venueIds: isMember ? member.venues : [],
    onSocketError: props?.onSocketError,
  });
  return [venues, loading, success];
};
