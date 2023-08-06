import { useEffect, useState } from "react";
import { useSocketCall } from "./useSocketCall";
import { IService, IVenue } from "../interfaces";
import { UseOnChangeValue, useOnChange } from "./useOnChange";

type UseGetServicesProps = {
  serviceIds: string[];
  onSocketError?: (err: string) => void;
};

export const useGetServices = ({
  serviceIds,
  onSocketError,
}: UseGetServicesProps): [UseOnChangeValue<IService[]>, boolean, boolean] => {
  const serviceProps = useOnChange<IService[]>([]);
  const [services, setService] = serviceProps;

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const setSocket = useSocketCall();

  useEffect(() => {
    getServices();
  }, [serviceIds]);

  const getServices = () => {
    if (isUpdated()) {
      return;
    }

    setLoading(true);
    setSuccess(false);

    setSocket(
      "services:get",
      { serviceIds },
      (data) => {
        setService(data);
        setLoading(false);
        setSuccess(true);
      },
      (err) => {
        onSocketError && onSocketError(err);
        setLoading(false);
        setSuccess(false);
      }
    );
  };

  const isUpdated = () => {
    let needToFind = serviceIds.length;
    let found = 0;
    for (let service of services) {
      if (serviceIds.includes(service.serviceId)) found++;
    }

    if (found !== needToFind) return false;

    return true;
  };

  return [serviceProps, loading, success];
};
