import { useEffect, useState } from "react";
import { useSocket, useUser } from "../../providers";
import { useAddress } from "./";
import { IMember, UserKind } from "../interfaces";
import { isEmpty, stringify } from "../utils";

const initialError = {
  email: false,
  userName: false,
  firstName: false,
  lastName: false,
  dob: false,
  phone: false,

  mainCountry: false,
  mainCity: false,
  mainState: false,
  mainStreet: false,
  mainZip: false,

  billingCountry: false,
  billingCity: false,
  billingState: false,
  billingStreet: false,
  billingZip: false,

  server: "",
  user: false,
  socket: false,
};

export type AccountInfoError = typeof initialError;

export const useAccountInfo = () => {
  const { socket } = useSocket();
  const { user, setUser } = useUser();

  const isMember = user?.userKind == UserKind.Member;
  const member = user as IMember;

  const [email, setEmail] = useState(user?.email ?? "");
  const [userName, setUserName] = useState(user?.userName ?? "");
  const [firstName, setFirstName] = useState(user?.firstName ?? "");
  const [lastName, setLastName] = useState(user?.lastName ?? "");
  const [dob, setDob] = useState(isMember ? member.dob : "");
  const [phone, setPhone] = useState(isMember ? member.phone : "");
  const mainAddressProps = useAddress(isMember ? member.address : undefined);
  const billingAddressProps = useAddress(
    isMember ? member.billingAddress : undefined
  );

  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(initialError);

  useEffect(() => {
    clearError();
  }, [
    email,
    userName,
    firstName,
    lastName,
    dob,
    phone,
    mainAddressProps.country,
    mainAddressProps.city,
    mainAddressProps.state,
    mainAddressProps.street,
    mainAddressProps.zip,
    billingAddressProps.country,
    billingAddressProps.city,
    billingAddressProps.state,
    billingAddressProps.street,
    billingAddressProps.zip,
  ]);

  useEffect(() => {
    if (!socket) return;

    socket.on("user:edit:success", (user) => {
      setSuccess(true);
      setUser(user);
    });

    socket.on("user:edit:fail", (msg) => {
      setSuccess(false);
      setError((prev) => ({ ...prev, server: msg }));
    });
  }, [socket]);

  const submit = () => {
    if (!user || !socket) return;
    if (!validate()) return;

    const data = {
      userId: user.userId,
      userKind: user.userKind,
      email,
      userName,
      firstName,
      lastName,
      dob,
      phoneNumber: phone,
      address: mainAddressProps.address,
      billingAddress: billingAddressProps.address,
    };

    socket.emit("user:edit", data);
  };

  const validate = () => {
    clearError();

    if (!user) setError((prev) => ({ ...prev, user: true }));
    if (!socket) setError((prev) => ({ ...prev, socket: true }));

    if (!user || !socket) return false;

    const isMember = user.userKind === UserKind.Member;

    if (isEmpty(email)) setError((prev) => ({ ...prev, email: true }));
    if (isEmpty(userName)) setError((prev) => ({ ...prev, userName: true }));
    if (isEmpty(firstName)) setError((prev) => ({ ...prev, firstName: true }));
    if (isEmpty(lastName)) setError((prev) => ({ ...prev, lastName: true }));

    if (
      isEmpty(email) ||
      isEmpty(userName) ||
      isEmpty(firstName) ||
      isEmpty(lastName)
    )
      return false;

    if (isMember) {
      if (isEmpty(dob)) setError((prev) => ({ ...prev, dob: true }));
      if (isEmpty(phone)) setError((prev) => ({ ...prev, phone: true }));

      if (isEmpty(mainAddressProps.country))
        setError((prev) => ({ ...prev, mainCountry: true }));
      if (isEmpty(mainAddressProps.city))
        setError((prev) => ({ ...prev, mainCity: true }));
      if (isEmpty(mainAddressProps.state))
        setError((prev) => ({ ...prev, mainState: true }));
      if (isEmpty(mainAddressProps.street))
        setError((prev) => ({ ...prev, mainStreet: true }));
      if (isEmpty(mainAddressProps.zip))
        setError((prev) => ({ ...prev, mainZip: true }));

      if (
        isEmpty(dob) ||
        isEmpty(phone) ||
        isEmpty(mainAddressProps.country) ||
        isEmpty(mainAddressProps.city) ||
        isEmpty(mainAddressProps.state) ||
        isEmpty(mainAddressProps.street) ||
        isEmpty(mainAddressProps.zip)
      )
        return false;
    }

    return true;
  };

  const clearError = () => {
    setSuccess(false);
    if (stringify(error) === stringify(initialError)) return;
    setError(initialError);
  };

  return {
    email,
    setEmail,
    userName,
    setUserName,
    firstName,
    setFirstName,
    lastName,
    setLastName,
    dob,
    setDob,
    phone,
    setPhone,
    mainAddress: mainAddressProps,
    billingAddress: billingAddressProps,
    success,
    error,
    submit,
  };
};
