import { useState } from "react";
import { useSocketCall } from "./useSocketCall";
import { ALL_SERVICE_TYPES, ServiceType } from "../interfaces";
import { isEmpty } from "../utils";
import { useUser } from "../../providers";

type UseCreateServiceProps = {
  serviceId: string;
};

const initialError = {
  title: false,
  desc: false,
  serviceType: false,

  server: "",
  user: false,
};

export const useCreateService = (props?: UseCreateServiceProps) => {
  const { user, setUser } = useUser();
  const setSocket = useSocketCall();

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [serviceType, setServiceType] = useState<ServiceType>("Food");
  const [error, setError] = useState(initialError);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const allServiceTypes = ALL_SERVICE_TYPES;

  const submit = () => {
    clear();

    if (!validate()) return;

    if (!user) return badCall((prev) => ({ ...prev, user: true }));

    setSuccess(false);
    setLoading(true);

    const success = (newUser: any) => {
      if (newUser) setUser(newUser);

      setSuccess(true);
      setLoading(false);
    };

    const fail = (err: string) => {
      setSuccess(false);
      setLoading(false);
    };

    const data = {
      userId: user.userId,
      title,
      desc,
      serviceType,
    };

    setSocket("services:create:host", data, success, fail);
  };

  const validate = () => {
    if (isEmpty(title)) return badCall((prev) => ({ ...prev, title: true }));
    if (isEmpty(desc)) return badCall((prev) => ({ ...prev, desc: true }));
    if (isEmpty(serviceType))
      return badCall((prev) => ({ ...prev, serviceType: true }));

    return true;
  };

  const badCall = (cb: (prev: typeof initialError) => typeof initialError) => {
    setError(cb);
    return false;
  };

  const clear = () => {
    setError(initialError);
  };

  return {
    title,
    setTitle,
    desc,
    setDesc,
    serviceType,
    setServiceType,
    allServiceTypes,
    submit,
    error,
    success,
    loading,
  };
};
