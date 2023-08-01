import {useEffect, useState} from 'react';
import {useSocketCall} from './useSocketCall';
import {IVenue} from '../interfaces';
import {UseOnChangeValue, useOnChange} from './useOnChange';

type UseGetVenuesProps = {
  venueIds: string[];
  onSocketError?: (err: string) => void;
};

export const useGetVenues = ({
  venueIds,
  onSocketError,
}: UseGetVenuesProps): [UseOnChangeValue<IVenue[]>, boolean, boolean] => {
  const venueProps = useOnChange<IVenue[]>([]);
  const [venues, setVenues] = venueProps;

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const setSocket = useSocketCall();

  useEffect(() => {
    getVenues();
  }, [venueIds]);

  const getVenues = () => {
    if (isUpdated()) {
      return;
    }

    setLoading(true);
    setSuccess(false);

    setSocket(
      'venues:get',
      {venueIds},
      data => {
        setVenues(data);
        setLoading(false);
        setSuccess(true);
      },
      err => {
        onSocketError && onSocketError(err);
        setLoading(false);
        setSuccess(false);
      },
    );
  };

  const isUpdated = () => {
    let needToFind = venueIds.length;
    let found = 0;
    for (let venue of venues) {
      if (venueIds.includes(venue.venueId)) found++;
    }

    if (found !== needToFind) return false;

    return true;
  };

  return [venueProps, loading, success];
};
