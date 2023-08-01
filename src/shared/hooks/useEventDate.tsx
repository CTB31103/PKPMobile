import { IEventDate, IJoinable } from "../interfaces";
import { useEffect, useRef, useState } from "react";
import { addDay, isEarlyMorning, toShortString, toTimeString } from "../utils";

const initialError = {
  startDate: false,
  startTime: false,
  endDate: false,
  endTime: false,
};

export type UseEventDateError = typeof initialError;

type UseEventDateProps = {
  complete: (date: IEventDate) => void;
  lastDate?: IEventDate;
  value?: IEventDate;
};

export const useEventDate = ({
  complete,
  lastDate,
  value,
}: UseEventDateProps) => {
  const initRan = useRef(false);

  const [runSubmit, setRunSubmit] = useState(0);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());

  const [error, setError] = useState(initialError);

  useEffect(() => {
    init();
  }, [value]);

  useEffect(() => {
    submit();
  }, [runSubmit]);

  const init = () => {
    if (runSubmit !== 0) return;
    if (initRan.current) return;

    if (value) {
      initRan.current = true;
      let _start = new Date(value.dateTime);
      let _end = new Date(value.endDateTime);

      setStartDate(_start);
      setEndDate(_end);
      return;
    }

    if (!lastDate) return;

    initRan.current = true;

    let date = addDay(new Date(lastDate.dateTime));

    let _lastDate = new Date(lastDate.endDateTime);
    let edited = false;

    if (isEarlyMorning(_lastDate) && !isEarlyMorning(date)) {
      edited = true;
      _lastDate = addDay(_lastDate);
    }

    if (!edited) {
      edited = true;
      while (date.getTime() > _lastDate.getTime()) {
        _lastDate = addDay(_lastDate);
      }
    }

    setRunSubmit((prev) => prev + 1);
    setStartDate(date);
    setEndDate(_lastDate);
  };

  const submit = () => {
    if (!value && !isValid()) return;

    if (runSubmit === 0) return;

    if (isSyncedWithValue()) return;

    let eDate = createEventDate();

    complete(eDate);
  };

  const isSyncedWithValue = () => {
    if (!value) return false;

    if (value.dateTime !== startDate.getTime()) return false;

    if (value.endDateTime !== endDate.getTime()) return false;

    return true;
  };

  const isValid = () => {
    if (endDate.getTime() <= startDate.getTime()) return false;

    return true;
  };

  const createEventDate = (): IEventDate => {
    const joinable: IJoinable = {
      allowApplications: false,
      accepted: [],
      applied: [],
      denied: [],
      invited: [],
    };
    return {
      dateId: value?.dateId ?? "",
      dateTime: startDate.getTime(),
      endDateTime: endDate.getTime(),
      startTime: toTimeString(startDate),
      endTime: toTimeString(endDate),
      format: toShortString(startDate),
      performers: joinable,
      promoters: joinable,
      services: joinable,
      sponsors: joinable,
      ticketScanners: joinable,
      venues: joinable,
    };
  };

  return {
    startDate,
    setStartDate: (date: Date) => {
      setStartDate(date);
      setRunSubmit((prev) => prev + 1);
    },
    endDate,
    setEndDate: (date: Date) => {
      setEndDate(date);
      setRunSubmit((prev) => prev + 1);
    },
    error,
  };
};
