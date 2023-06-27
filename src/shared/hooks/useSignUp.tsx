import React, { useState, useEffect } from "react";
import { useSocket } from "../../providers/SocketProvider";
import { IAddress, UserKind } from "../interfaces";
import { useUser } from "../../providers/UserProvider";
import { useAddress } from "./useAddress";

const initialError = {
  email: false,
  password: false,
  rePassword: false,
  pwdMatch: false,
  firstName: false,
  lastName: false,
  userName: false,
  member: false,
  dob: false,
  phone: false,
  country: false,
  state: false,
  city: false,
  zip: false,
  street: false,
  socket: false,
  server: "",
};

export type SignUpErrorType = typeof initialError;

export const useSignUp = () => {
  const { socket } = useSocket();
  const { setUser } = useUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userName, setUserName] = useState("");
  const [member, setMember] = useState(false);
  const [dob, setDob] = useState("");
  const [phone, setPhone] = useState("");
  const addressState = useAddress();
  const [error, setError] = useState(initialError);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    clearError();
  }, [
    email,
    password,
    rePassword,
    firstName,
    lastName,
    userName,
    member,
    dob,
    phone,
    addressState.country,
    addressState.state,
    addressState.city,
    addressState.zip,
    addressState.street,
  ]);

  useEffect(() => {
    if (!socket) return;

    socket.on("user:signup:success", (user) => {
      setUser(user);
      setSuccess(true);
    });

    socket.on("user:signup:fail", (msg) => {
      setError((prev) => ({ ...prev, server: msg }));
    });
  }, [socket]);

  const submit = () => {
    if (!validate()) return;
    if (!socket) return;

    const data = {
      firstName,
      lastName,
      userName,
      email,
      password,
      userKind: member ? UserKind.Member : UserKind.Customer,
      address: member ? addressState.address : undefined,
      dob: member ? dob : undefined,
      phoneNumber: member ? phone : undefined,
    };

    socket.emit("user:signup", data);
  };

  const validate = () => {
    clearError();

    if (email.length == 0) setError((prev) => ({ ...prev, email: true }));
    if (password.length == 0) setError((prev) => ({ ...prev, password: true }));
    if (password != rePassword)
      setError((prev) => ({ ...prev, pwdMatch: true }));
    if (rePassword.length == 0)
      setError((prev) => ({ ...prev, rePassword: true }));
    if (firstName.length == 0)
      setError((prev) => ({ ...prev, firstName: true }));
    if (lastName.length == 0) setError((prev) => ({ ...prev, lastName: true }));
    if (userName.length == 0) setError((prev) => ({ ...prev, userName: true }));
    if (!socket) setError((prev) => ({ ...prev, socket: true }));

    if (member) {
      if (dob.length == 0) setError((prev) => ({ ...prev, dob: true }));
      if (phone.length == 0) setError((prev) => ({ ...prev, phone: true }));
      if (addressState.country.length == 0)
        setError((prev) => ({ ...prev, country: true }));
      if (addressState.state.length == 0)
        setError((prev) => ({ ...prev, state: true }));
      if (addressState.city.length == 0)
        setError((prev) => ({ ...prev, city: true }));
      if (addressState.zip.length == 0)
        setError((prev) => ({ ...prev, zip: true }));
      if (addressState.street.length == 0)
        setError((prev) => ({ ...prev, street: true }));
    }

    if (
      email.length == 0 ||
      password.length == 0 ||
      rePassword.length == 0 ||
      firstName.length == 0 ||
      lastName.length == 0 ||
      userName.length == 0 ||
      !socket
    )
      return false;

    if (member) {
      if (
        dob.length == 0 ||
        phone.length == 0 ||
        addressState.country.length == 0 ||
        addressState.state.length == 0 ||
        addressState.city.length == 0 ||
        addressState.zip.length == 0 ||
        addressState.street.length == 0
      )
        return false;
    }

    return true;
  };

  const clearError = () => {
    setError(initialError);
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    rePassword,
    setRePassword,
    firstName,
    setFirstName,
    lastName,
    setLastName,
    userName,
    setUserName,
    member,
    toggleMember: () => setMember((prev) => !prev),
    dob,
    setDob,
    phone,
    setPhone,
    ...addressState,
    submit,
    success,
    error,
  };
};
