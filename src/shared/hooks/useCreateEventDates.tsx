import {useEffect, useRef, useState} from 'react';
import {useEvent, useSocket, useUser} from '../../providers';
import {IEventDate} from '../interfaces';

const initialError = {
  dates: -1,
  socket: false,
  user: false,
  server: '',
};

type UseCreateEventDatesProps = {
  autoSubmit: boolean;
};

export const useCreateEventDates = (props?: UseCreateEventDatesProps) => {
  const {event, setEvent} = useEvent();
  const {user} = useUser();
  const {socket} = useSocket();

  const maxDates = 7;

  const initRan = useRef(false);
  const fromInit = useRef(false);

  const [render, setRender] = useState<number[]>([1]);
  const [dates, setDates] = useState<IEventDate[]>([]);
  const [lastUpdated, setLastUpdated] = useState<number>(-1);

  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState<number | null>(null);
  const [error, setError] = useState(initialError);

  useEffect(() => {
    init();
  }, [event?.draftId]);

  useEffect(() => {
    if (props?.autoSubmit === false) return;

    if (fromInit.current) {
      fromInit.current = false;
      return;
    }

    submit();
  }, [dates]);

  useEffect(() => {
    if (!socket) return;

    socket.on('event:create:dates:success', event => {
      setEvent(event);
      setSuccess(true);
      setLoading(null);
    });

    socket.on('event:create:dates:fail', msg => {
      setError(prev => ({...prev, server: msg}));
      setSuccess(false);
      setLoading(null);
    });
  }, [socket]);

  const init = () => {
    if (!event) return;
    if (initRan.current) return;
    if (dates.length !== 0) return;

    let length = event.dates.length;
    let newRender = [1];

    while (newRender.length < length) {
      newRender.push(1);
    }

    initRan.current = true;
    fromInit.current = true;

    setDates(event.dates);
    setRender(newRender);
  };

  const submit = () => {
    setLoading(null);

    if (!event) return;
    if (!socket) return;
    if (!user) return;

    if (!validate()) return;

    if (isSyncedWithEvent()) return;

    setLoading(lastUpdated);
    setSuccess(false);

    const data = {
      userId: user.userId,
      draftId: event.draftId,
      dates,
    };

    socket.emit('event:create:dates', data);
  };

  const validate = () => {
    if (dates.length === 0) return false;

    for (let date of dates) {
      let start = new Date(date.dateTime);
      let end = new Date(date.endDateTime);

      if (start.getTime() > end.getTime()) return false;
    }

    return true;
  };

  const isSyncedWithEvent = () => {
    if (!event) return false;

    let eDates = event.dates;
    let eLength = event.dates.length;

    let dLength = dates.length;

    let maxLength =
      event.dates.length > dates.length ? event.dates.length : dates.length;

    for (let i = 0; i < maxLength; i++) {
      let eDate = i + 1 <= eLength ? eDates[i] : undefined;
      let date = i + 1 <= dLength ? dates[i] : undefined;

      if (!eDate || !date) return false;

      if (eDate.dateTime !== date.dateTime) return false;

      if (eDate.endDateTime !== date.endDateTime) return false;
    }

    return true;
  };

  const addDate = (index: number, date: IEventDate) => {
    let newDates = [...dates];
    let maxIndex = dates.length - 1;

    if (index > maxIndex) newDates.push(date);
    else newDates[index] = date;

    setDates(newDates);
    setLastUpdated(index);
  };

  const removeDate = (index: number) => {
    let newDates = [...dates];
    let newRender = [...render];
    let maxIndex = dates.length - 1;

    if (index > maxIndex) return;

    newDates = newDates.filter((val, ind) => index !== ind);
    if (index !== 0) newRender = newRender.filter((val, ind) => index !== ind);

    setDates(newDates);
    setRender(newRender);
  };

  const canAddRender = () => {
    if (render.length >= maxDates) return false;

    if (render.length > dates.length) return false;

    if (!validate()) return false;

    return true;
  };

  const addRender = () => {
    if (render.length >= maxDates) return;

    let newRender = [...render];
    newRender.push(1);

    setRender(newRender);
  };

  return {
    render,
    dates,
    success,
    maxDates,
    loading,
    error,
    fromInit: fromInit.current,
    submit,
    addDate,
    removeDate,
    addRender,
    canAddRender,
  };
};
