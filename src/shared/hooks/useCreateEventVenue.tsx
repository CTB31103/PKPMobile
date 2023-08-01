import {IEventDate, IVenue, JoinableSetterKey, UserKind} from '../interfaces';
import {useEvent} from '../../providers';
import {useEffect, useState} from 'react';
import {useGetVenues} from './useGetVenues';
import {useMustBeUserKind} from './useMustUserKind';
import {useArray} from './useArray';
import {useSocketCall} from './useSocketCall';
import {useOnChange} from './useOnChange';
import {useGetUserVenues} from './useGetUserVenues';
import {useInit} from './useInit';
import {useTimeout} from './useTimeout';
import {stringify} from '../utils';

const initialError = {
  selectVenue: false,
  selectDates: false,
  publicVenues: false,
  userVenues: false,

  event: false,
  user: false,
  socket: false,
  server: '',
};

export const useCreateEventVenue = () => {
  const {event, eventChange, setEvent} = useEvent();
  const {user, member} = useMustBeUserKind({
    kind: UserKind.Member,
  });

  const setEventVenueSocket = useSocketCall();
  const [setSuccessTimeout, runSuccessTimeout] = useTimeout();
  const [eventVenueLoading, setEventVenueLoading] = useState(false);
  const [eventVenueSuccess, setEventVenueSuccess] = useState(false);
  const [error, setError] = useState(initialError);

  /**
   * Hold Venue Ids of admitted
   * venues and their corresponding
   * venue objects from users and public venues
   */
  const memberVenues = member?.venues ?? [];
  const [admittedVenueIds, setAdmittedVenueIds, addmittedVenueIdChange] =
    useArray<string>([]);

  const publicVenueIds =
    memberVenues.length > 0
      ? admittedVenueIds.filter(venueId => !memberVenues.includes(venueId))
      : [];

  const [[userVenues, _setUserVenues, userVenuesChange], usersLoading] =
    useGetUserVenues({
      onSocketError: err => setError(prev => ({...prev, userVenues: true})),
    });
  const [[publicVenues, _setPublicVenues, publicVenuesChange], publicLoading] =
    useGetVenues({
      venueIds: publicVenueIds,
      onSocketError: err => setError(prev => ({...prev, publicVenues: true})),
    });
  const admittedUserVenues = userVenues.filter(venue =>
    admittedVenueIds.includes(venue.venueId),
  );
  const nonAdmittedUserVenues = userVenues.filter(
    venue => !admittedVenueIds.includes(venue.venueId),
  );
  const [admittedVenues, setAdmittedVenues, admittedVenuesChange] =
    useArray<IVenue>([]);

  /**
   * Select venue and dates to
   * submit either to remove or add to event
   */
  const [isRemoving, setIsRemoving, isRemovingChange] = useOnChange(false);
  const [canAdd, setCanAdd] = useOnChange(false);
  const [selectedVenue, setSelectedVenue] = useOnChange<IVenue | null>(null);
  const [selectedDates, setSelectedDates] = useArray<string>([]);
  const [showDates, setShowDates, showDatesChange] = useArray<IEventDate>([]);
  const [dates, setDates] = useArray<IEventDate>([]);
  const [disabledDates, setDisabledDates] = useArray<string>([]);

  useInit(() => {
    setAdmittedVenueIds.setValidator((arr, val) => !arr.includes(val));
    setSelectedDates.setValidator((arr, val) => !arr.includes(val));
  });

  useEffect(() => {
    init();
  }, [eventChange]);

  useEffect(() => {
    findVenueDates();
  }, [isRemovingChange]);

  useEffect(() => {
    updateAdmittedVenues();
  }, [addmittedVenueIdChange, userVenuesChange, publicVenuesChange]);

  useEffect(() => {
    updateCanAdd();
  }, [admittedVenuesChange, addmittedVenueIdChange]);

  const init = () => {
    if (!event) return;

    let venueIds: string[] = [];
    let disabledDates: string[] = [];

    for (let date of event.dates) {
      let dateVenues = date.venues;
      let accepted = dateVenues.accepted;
      if (accepted.length <= 0) continue;

      // let hasVenue = false;

      accepted.forEach(venueId => {
        if (venueIds.includes(venueId)) {
          return;
        }
        venueIds.push(venueId);
      });

      disabledDates.push(date.dateId);
    }

    setDisabledDates.set(disabledDates);
    setAdmittedVenueIds.set(venueIds);
    setDates.set(event.dates);
  };

  // Find the correct dates to display on the venue date picker
  const findVenueDates = () => {
    if (!selectedVenue) {
      return;
    }
    if (dates.length <= 0) {
      return;
    }

    let newShowDateIds: string[] = [];

    for (let date of dates) {
      if (!isRemoving) {
        if (date.venues.accepted.length > 0) continue;
        newShowDateIds.push(date.dateId);
        continue;
      }

      for (let venueId of date.venues.accepted) {
        if (newShowDateIds.includes(date.dateId)) continue;
        if (venueId === selectedVenue.venueId) newShowDateIds.push(date.dateId);
      }
    }

    let newShowDates = dates.filter(date =>
      newShowDateIds.includes(date.dateId),
    );
    setShowDates.set(newShowDates);
  };

  // Send a socket call to add a venue to selected dates
  const submit = () => {
    clearError();

    if (!member || !user) return setError(prev => ({...prev, user: true}));
    if (!event) return setError(prev => ({...prev, event: true}));
    if (!selectedVenue) return setError(prev => ({...prev, selectVenue: true}));
    if (selectedDates.length <= 0)
      return setError(prev => ({...prev, selectDates: true}));

    setEventVenueLoading(true);
    setEventVenueSuccess(false);

    const success = (draft: any) => {
      setEvent(draft);
      setSuccessTimeout(() => {
        setEventVenueLoading(false);
        setEventVenueSuccess(true);
      }, 150);
      runSuccessTimeout();

      setSelectedVenue(null);
      setSelectedDates.set([]);
    };
    const fail = (err: string) => {
      setError(prev => ({...prev, server: err}));
      setEventVenueLoading(false);
      setEventVenueSuccess(false);

      setSelectedVenue(null);
      setSelectedDates.set([]);
    };

    let setterKey: JoinableSetterKey = 'accepted';
    let venueId = selectedVenue.venueId;
    let draftId = event.draftId;
    const data = {
      userId: member.userId,
      draftId,
      dateIds: selectedDates,
      venueId,
      setterKey,
      adding: isRemoving ? false : true,
    };
    setEventVenueSocket('event:create:venue', data, success, fail);
  };

  // Add or remove if the id is allready in the selected dates
  const toggleSelectedDate = (dateId: string) => {
    let index = selectedDates.findIndex(xval => dateId === xval);
    if (selectedDates.includes(dateId)) {
      setSelectedDates.remove(index);
      return;
    }
    setSelectedDates.add(dateId);
  };

  // Map admitted venueIds into venue objects
  const updateAdmittedVenues = () => {
    if (userVenues.length == 0 && publicVenues.length == 0) return;

    let hasChanged = false;
    admittedVenueIds.forEach(venueId => {
      let found = admittedVenues.find(venue => venue.venueId === venueId);
      if (!found) hasChanged = true;
    });
    if (!hasChanged && admittedVenues.length == admittedVenueIds.length) {
      return;
    }

    let newAdmittedVenues: IVenue[] = [];

    for (let venueId of admittedVenueIds) {
      let userVenue = admittedUserVenues.find(
        venue => venue.venueId === venueId,
      );
      let publicVenue = publicVenues.find(venue => venue.venueId === venueId);

      let venue = userVenue;

      if (!venue) {
        venue = publicVenue;
      }

      if (!venue) {
        return;
      }

      newAdmittedVenues.push(venue);
    }

    setAdmittedVenues.set(newAdmittedVenues);
  };

  // Update the status of if a user can select any more venues
  const updateCanAdd = () => {
    if (!event) return;

    let filledDates = 0;

    for (let date of event.dates) {
      if (date.venues.accepted.length > 0) filledDates++;
    }

    let newCanAdd = filledDates !== event.dates.length;

    setCanAdd(newCanAdd);
  };

  // Clear the error state
  const clearError = () => {
    setError(initialError);
  };

  return {
    // venues
    admittedVenues,
    userVenues,
    nonAdmittedUserVenues,
    usersLoading,
    publicLoading,

    // state
    dates,
    showDates,
    disabledDates,
    showDatesChange,
    selectedDates,
    setSelectedDates: setSelectedDates.set,
    selectDate: toggleSelectedDate,
    selectedVenue,
    selectVenue: setSelectedVenue,
    canAdd,
    isRemoving,
    setIsRemoving,

    // functionality
    eventVenueLoading,
    eventVenueSuccess,
    submit,
    error,
  };
};
