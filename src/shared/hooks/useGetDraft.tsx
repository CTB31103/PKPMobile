import {useEvent, useSocket} from '../../providers';
import {useEffect, useState} from 'react';
import {useLog} from './useLog';

const initialError = {
  socket: false,
  server: '',
};

export const useGetDraft = (draftId?: string, logs?: boolean) => {
  const {event, setEvent} = useEvent();
  const {socket} = useSocket();

  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState(initialError);

  const log = useLog(logs);

  useEffect(() => {
    init();
  }, [draftId]);

  useEffect(() => {
    if (!socket) return;

    socket.on('event:get:success', event => {
      setEvent(event);
      setSuccess(true);
      setLoading(false);
    });

    socket.on('event:get:fail', msg => {
      setError(prev => ({...prev, server: msg}));
      setSuccess(false);
      setLoading(false);
    });
  }, [socket]);

  const init = () => {
    clear();
    log(`Get Draft Called`, false);
    if (!draftId) {
      log(`No draft id`);
      return;
    }
    if (draftId == event?.draftId) {
      log(`Event must exist and be is the same as requested`);
      return;
    }
    if (!socket) {
      log(`No socket`);
      return setError(prev => ({...prev, socket: true}));
    }

    setLoading(true);
    setSuccess(false);

    log(`Socket emit: event:get`);
    socket.emit('event:get', {draftId});
  };

  const clear = () => {
    setError(initialError);
  };

  return {
    success,
    loading,

    error,
  };
};
