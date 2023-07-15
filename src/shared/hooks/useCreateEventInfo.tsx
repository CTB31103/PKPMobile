import { useEffect, useState } from "react";
import { useEvent, useSocket, useUser } from "../../providers";
import { isEmpty } from "../utils";

const initialError = {
  title: false,
  desc: false,

  server: "",
  user: false,
  socket: false,
};

export const useCreateEventInfo = () => {
  const { user, setUser } = useUser();
  const { event, setEvent } = useEvent();
  const { socket } = useSocket();

  const [title, setTitle] = useState(event?.title ?? "");
  const [desc, setDesc] = useState(event?.desc ?? "");

  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState(initialError);

  useEffect(() => {
    init();
  }, [event]);

  useEffect(() => {
    if (!socket) return;

    socket.on("user:draft:created", (user) => {
      setUser(user);
    });

    socket.on("event:create:info:success", (event) => {
      setEvent(event);
      setSuccess(true);
      setLoading(false);
    });

    socket.on("event:create:info:fail", (msg) => {
      setError((prev) => ({ ...prev, server: msg }));
      setSuccess(false);
      setLoading(false);
    });
  }, [socket]);

  const init = () => {
    if (!event) return;

    if (isEmpty(title) && isEmpty(desc)) {
      setTitle(event.title);
      setDesc(event.desc);
    }
  };

  const submit = () => {
    if (!socket) return;
    if (!user) return;
    if (!validate()) return;

    setLoading(true);

    const data = {
      userId: user.userId,
      draftId: event?.draftId,
      title,
      desc,
    };

    socket.emit("event:create:info", data);
  };

  const validate = () => {
    clear();

    if (isEmpty(title)) return false;
    if (isEmpty(desc)) return false;

    return true;
  };

  const clear = () => {
    setSuccess(false);
    setLoading(false);
    setError(initialError);
  };

  return {
    submit,
    title,
    setTitle,
    desc,
    setDesc,
    success,
    loading,
    error,
  };
};
