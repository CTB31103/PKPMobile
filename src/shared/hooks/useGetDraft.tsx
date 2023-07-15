import { useEvent, useSocket } from "../../providers";
import { useEffect, useState } from "react";

const initialError = {
  socket: false,
  server: "",
};

export const useGetDraft = (draftId?: string) => {
  const { setEvent } = useEvent();
  const { socket } = useSocket();

  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState(initialError);

  useEffect(() => {
    init();
  }, [draftId]);

  useEffect(() => {
    if (!socket) return;

    socket.on("event:get:success", (event) => {
      setEvent(event);
      setSuccess(true);
      setLoading(false);
    });

    socket.on("event:get:fail", (msg) => {
      setError((prev) => ({ ...prev, server: msg }));
      setSuccess(false);
      setLoading(false);
    });
  }, [socket]);

  const init = () => {
    clear();
    if (!draftId) return;
    if (!socket) return setError((prev) => ({ ...prev, socket: true }));

    setLoading(true);
    setSuccess(false);

    socket.emit("event:get", { draftId });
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
