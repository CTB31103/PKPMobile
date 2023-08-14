import { useState } from "react";
import { useSocketCall } from "./useSocketCall";
import { IUser } from "../interfaces";
import { useUser } from "../../providers";
import { isEmpty } from "../utils";

const initialError = {
  firstName: false,
  lastName: false,
  email: false,
  userName: false,

  user: false,
  server: "",
};

type InitialErrorType = typeof initialError;

export const useCreateTeamMember = () => {
  const { user, setUser } = useUser();
  const setSocket = useSocketCall();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [userName, setUserName] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(initialError);

  const submit = () => {
    clearError();

    if (!user) return badValidate((prev) => ({ ...prev, user: true }));
    if (!validate()) return;

    setLoading(true);
    setSuccess(false);

    const successCall = (newUser?: IUser) => {
      if (newUser) setUser(newUser);

      setLoading(false);
      setSuccess(true);
    };

    const failCall = (err: string) => {
      setError((prev) => ({ ...prev, server: err }));
      setLoading(false);
      setSuccess(false);
    };

    const data = {
      userId: user.userId,
      firstName,
      lastName,
      email,
      userName,
    };

    setSocket(`users:create:unclaimed`, data, successCall, failCall);
  };

  const validate = () => {
    if (isEmpty(userName))
      return badValidate((prev) => ({ ...prev, userName: true }));
    if (isEmpty(firstName))
      return badValidate((prev) => ({ ...prev, firstName: true }));
    if (isEmpty(lastName))
      return badValidate((prev) => ({ ...prev, lastName: true }));
    if (isEmpty(email))
      return badValidate((prev) => ({ ...prev, email: true }));

    return true;
  };

  const generateError = (key: keyof InitialErrorType) => {
    if (key === "email") return "Missing Email";
    if (key === "firstName") return "Missing First Name";
    if (key === "lastName") return "Missing Last Name";
    if (key === "userName") return "Missing Stage Name";
    return "";
  };

  const badValidate = (cb: (prev: InitialErrorType) => InitialErrorType) => {
    setError(cb);
    return false;
  };

  const clearError = () => {
    setError(initialError);
  };

  return {
    firstName,
    setFirstName,
    lastName,
    setLastName,
    email,
    setEmail,
    userName,
    setUserName,
    submit,
    generateError,
    loading,
    success,
    error,
  };
};
