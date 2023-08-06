import {
  useInit,
  useMustBeUserKind,
  useOnChange,
  useSocketCall,
  useTimeout,
} from './';
import {useGetServices} from './useGetServices';
import {useArray} from './useArray';
import {IEventDate, IService, JoinableSetterKey} from '../interfaces';
import {useEvent} from '../../providers';
import {useEffect, useState} from 'react';

const initialError = {
  selectDates: false,
  selectService: false,

  userServices: false,
  publicServices: false,

  event: false,
  user: false,
  socket: false,
  server: '',
};

export const useCreateEventService = () => {
  const {event, setEvent, eventChange} = useEvent();
  const {member, user} = useMustBeUserKind({});

  const setEventServiceSocket = useSocketCall();
  const [setSuccessTimeout, runSuccessTimeout] = useTimeout();
  const [eventServiceLoading, setEventServiceLoading] = useState(false);
  const [eventServiceSuccess, setEventServiceSuccess] = useState(false);
  const [error, setError] = useState(initialError);

  /**
   * Hold Service Ids of admitted
   * venues and their corresponding
   * Service objects from users and public venues
   */
  const memberServiceIds = member?.services ?? [];
  const [admittedServiceIds, setAdmittedServiceIds, addmittedServiceIdChange] =
    useArray<string>([]);

  const publicServiceIds =
    memberServiceIds.length > 0
      ? admittedServiceIds.filter(
          serviceId => !memberServiceIds.includes(serviceId),
        )
      : [];
  const [[userServices, _setUserService, userServicesChange], userServiceLoad] =
    useGetServices({
      onSocketError: err => setError(prev => ({...prev, userServices: true})),
      serviceIds: memberServiceIds,
    });
  const [
    [publicServices, _setPublicService, publicServicesChange],
    publicServiceLoad,
  ] = useGetServices({
    onSocketError: err => setError(prev => ({...prev, publicServices: true})),
    serviceIds: publicServiceIds,
  });

  const admittedUserServices = userServices.filter(service =>
    admittedServiceIds.includes(service.serviceId),
  );
  const nonAdmittedUserServices = userServices.filter(
    service => !admittedServiceIds.includes(service.serviceId),
  );

  const [admittedServices, setAdmittedServices, admittedServicesChange] =
    useArray<IService>([]);

  /**
   * Select Service and dates tof
   * submit either to remove or add to event
   */
  const [isRemoving, setIsRemoving, isRemovingChange] = useOnChange(false);
  const [canAdd, setCanAdd] = useOnChange(false);
  const [selectedDates, setSelectedDates] = useArray<string>([]);
  const [showDates, setShowDates, showDatesChange] = useArray<IEventDate>([]);
  const [dates, setDates] = useArray<IEventDate>([]);
  const [disabledDates, setDisabledDates] = useArray<string>([]);
  const [selectedService, setSelectedService] = useOnChange<IService | null>(
    null,
  );

  useInit(() => {
    setAdmittedServiceIds.setValidator((arr, val) => !arr.includes(val));
    setSelectedDates.setValidator((arr, val) => !arr.includes(val));
  });

  useEffect(() => {
    init();
  }, [eventChange]);

  useEffect(() => {
    selectShowDates();
  }, [isRemovingChange]);

  useEffect(() => {
    updateAdmittedSevices();
  }, [addmittedServiceIdChange, userServicesChange, publicServicesChange]);

  useEffect(() => {
    updateCanAdd();
  }, [admittedServicesChange, addmittedServiceIdChange]);

  const init = () => {
    if (!event) return;

    let serviceIds: string[] = [];
    let disabledDates = [];

    for (let date of event.dates) {
      let dateServices = date.services;
      let accepted = dateServices.accepted;
      if (accepted.length <= 0) continue;

      accepted.forEach(serviceId => {
        if (serviceIds.includes(serviceId)) {
          return;
        }
        serviceIds.push(serviceId);
      });

      disabledDates.push(date.dateId);
    }

    setDisabledDates.set(disabledDates);
    setAdmittedServiceIds.set(serviceIds);
    setDates.set(event.dates);
  };

  const submit = () => {
    clearError();

    if (!member || !user) return setError(prev => ({...prev, user: true}));
    if (!event) return setError(prev => ({...prev, event: true}));
    if (!selectedService)
      return setError(prev => ({...prev, selectService: true}));
    if (selectedDates.length <= 0)
      return setError(prev => ({...prev, selectDates: true}));

    setEventServiceLoading(true);
    setEventServiceSuccess(false);

    const success = (draft: any) => {
      setEvent(draft);
      setSuccessTimeout(() => {
        setEventServiceLoading(false);
        setEventServiceSuccess(true);
      }, 150);
      runSuccessTimeout();

      setSelectedService(null);
      setSelectedDates.set([]);
    };
    const fail = (err: string) => {
      setError(prev => ({...prev, server: err}));
      setEventServiceLoading(false);
      setEventServiceSuccess(false);

      setSelectedService(null);
      setSelectedDates.set([]);
    };

    let setterKey: JoinableSetterKey = 'accepted';
    let serviceId = selectedService.serviceId;
    let draftId = event.draftId;
    const data = {
      userId: member.userId,
      draftId,
      dateIds: selectedDates,
      serviceId,
      setterKey,
      adding: isRemoving ? false : true,
    };

    setEventServiceSocket('event:create:service', data, success, fail);
  };

  const selectShowDates = () => {
    if (!selectedService) {
      return;
    }
    if (dates.length <= 0) {
      return;
    }

    let newShowDateIds: string[] = [];

    for (let date of dates) {
      if (!isRemoving) {
        if (date.services.accepted.length > 0) continue;
        newShowDateIds.push(date.dateId);
        continue;
      }

      for (let serviceId of date.services.accepted) {
        if (newShowDateIds.includes(date.dateId)) continue;
        if (serviceId === selectedService.serviceId)
          newShowDateIds.push(date.dateId);
      }
    }

    let newShowDates = dates.filter(date =>
      newShowDateIds.includes(date.dateId),
    );
    setShowDates.set(newShowDates);
  };

  const toggleSelectedDate = (dateId: string) => {
    let index = selectedDates.findIndex(xval => dateId === xval);
    if (selectedDates.includes(dateId)) {
      setSelectedDates.remove(index);
      return;
    }
    setSelectedDates.add(dateId);
  };

  const updateAdmittedSevices = () => {
    if (userServices.length == 0 && publicServices.length == 0) return;

    let hasChanged = false;
    admittedServiceIds.forEach(serviceId => {
      let found = admittedServices.find(
        service => service.serviceId === serviceId,
      );
      if (!found) hasChanged = true;
    });
    if (!hasChanged && admittedServices.length == admittedServiceIds.length) {
      return;
    }

    let newAdmittedServices: IService[] = [];

    for (let serviceId of admittedServiceIds) {
      let userVenue = admittedUserServices.find(
        service => service.serviceId === serviceId,
      );
      let publicService = publicServices.find(
        service => service.serviceId === serviceId,
      );

      let service = userVenue;

      if (!service) {
        service = publicService;
      }

      if (!service) {
        return;
      }

      newAdmittedServices.push(service);
    }

    setAdmittedServices.set(newAdmittedServices);
  };

  const updateCanAdd = () => {
    if (!event) return;

    let filledDates = 0;

    for (let date of event.dates) {
      if (date.services.accepted.length > 0) filledDates++;
    }

    let newCanAdd = filledDates !== event.dates.length;

    setCanAdd(newCanAdd);
  };

  // Clear the error state
  const clearError = () => {
    setError(initialError);
  };

  return {
    admittedServices,
    userServices,
    nonAdmittedUserServices,
    userServiceLoad,
    publicServiceLoad,

    // state
    dates,
    showDates,
    disabledDates,
    showDatesChange,
    selectedDates,
    setSelectedDates: setSelectedDates.set,
    selectDate: toggleSelectedDate,
    selectedService,
    selectService: setSelectedService,
    canAdd,
    isRemoving,
    setIsRemoving,

    // functionality
    eventServiceLoading,
    eventServiceSuccess,
    submit,
    error,
  };
};
