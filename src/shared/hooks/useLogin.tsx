import { useState, useCallback, useEffect } from "react";
import { useSocket } from "../../providers/SocketProvider";
import { IUser } from "../interfaces";
import { useUser } from "../../providers/UserProvider";
import { stringify } from "../utils";

const initialError = {
  email: false,
  password: false,
  socket: false,
  serverMsg: "",
};

export type LoginErrorType = typeof initialError;

export const useLogin = () => {
  const { socket } = useSocket();
  const { setUser } = useUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(initialError);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!socket) return;

    socket.on("user:login:success", (user: IUser) => {
      setUser(user);
      setSuccess(true);
    });

    socket.on("user:login:fail", (err: string) => {
      setError((prev) => ({ ...prev, serverMsg: err }));
    });
  }, [socket]);

  // Submit the email and password to the server
  const submit = () => {
    if (!validate()) return;
    if (!socket) return;

    const data = {
      email,
      password,
    };

    socket.emit("user:login", data);
  };

  // Validate the fields are not empty
  const validate = useCallback(() => {
    clearError();

    if (email.length == 0) setError((prev) => ({ ...prev, email: true }));
    if (password.length == 0) setError((prev) => ({ ...prev, password: true }));
    if (!socket) setError((prev) => ({ ...prev, socket: true }));

    if (email.length == 0 || password.length == 0 || !socket) return false;

    return true;
  }, [email, password, socket]);

  const clearError = () => {
    if (stringify(error) === stringify(initialError)) return;
    setError(initialError);
  };

  const _setEmail = (value: string) => {
    clearError();
    setEmail(value);
  };

  const _setPassword = (value: string) => {
    clearError();
    setPassword(value);
  };

  return {
    email,
    setEmail: _setEmail,
    password,
    setPassword: _setPassword,
    error,
    submit,
    success,
  };
};
