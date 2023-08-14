import {ScrollView, Text, View} from 'react-native';
import {COLORS, STYLES} from '../Styles';
import {
  useCreateEventService,
  useErrorMessage,
  useInit,
  useSetHeader,
  useSuccess,
  useToast,
} from '../hooks';
import {UserServicesProps} from '../navigation';
import {BorderButton, DateCard, Loading, ServiceCard} from '../components';
import {IEventDate, IService} from '../interfaces';
import {useCallback, useEffect} from 'react';

export const UserServicesPage = ({navigation, route}: UserServicesProps) => {
  const routeDates = route.params?.dates;
  const isAddingToEvents = routeDates === undefined ? false : true;
  const {successMessage} = useToast();
  useSetHeader(
    {
      title: isAddingToEvents ? 'Create Event' : 'My Services',
      subTitle: isAddingToEvents ? 'Select My Services' : undefined,
      icon1: {
        name: 'left',
        hidden: false,
        onPress: () => {
          navigation.goBack();
        },
      },
      icon2: {
        hidden: true,
      },
      icon3: {
        hidden: true,
      },
      icon4: {
        name: 'add',
        inactiveColor: 'secondary',
        activeColor: 'primary',
        onPress: () => goToCreateService(),
        hidden: false,
      },
    },
    [],
    0,
  );

  const {
    dates,
    selectedDates,
    disabledDates,
    selectDate,
    setSelectedDates,

    userServices,
    admittedServices,
    selectedService,
    selectService,

    eventServiceLoading,
    userServiceLoad,
    publicServiceLoad,

    eventServiceSuccess,

    setIsRemoving,
    submit,
    error,
  } = useCreateEventService();
  useErrorMessage({
    error,
    generateMessage: key => {
      if (key === 'publicServices')
        return 'Could not get services, please try again later';
      if (key === 'userServices')
        return 'Could not get services, please try again later';
      if (key === 'selectDates')
        return 'Must select at least one date to submit';
      if (key === 'selectService') return 'Must select a service to submit';

      if (key === 'event')
        return 'Missing Event, please come back to this page later';
      if (key === 'socket') return 'No connection, please try again later';
      if (key === 'user') return 'Must be a member to access';
      return '';
    },
  });
  let admittedServiceIds = useCallback(
    (arr: IService[]) => arr.map(val => val.serviceId),
    [],
  )(admittedServices);
  let showService = userServices;

  useInit(() => {
    init();
  });

  useEffect(() => {
    showService = showService.reverse();
  }, [userServices.length]);

  useSuccess(eventServiceSuccess, () => {
    if (!eventServiceSuccess) return;

    showSuccessMessage();
    navigation.goBack();
  });

  const showSuccessMessage = () => {
    successMessage({
      title: 'Event Saved',
      props: {
        icon: {
          hidden: false,
          name: 'save',
          inactiveColor: 'white',
          activeColor: 'white',
        },
      },
    });
  };

  const init = () => {
    if (!isAddingToEvents || !routeDates) return;
    setSelectedDates(routeDates);
  };

  const onServicePress = (service: IService) => () => {
    setIsRemoving(false);
    if (selectedService?.serviceId === service.serviceId) selectService(null);
    else selectService(service);
  };

  const onDatePress = (date: IEventDate) => () => selectDate(date.dateId);

  const goToCreateService = () => {
    navigation.navigate(`CreateService`);
  };

  return (
    <View style={[STYLES.page]}>
      <ScrollView style={[STYLES.ph30]}>
        {isAddingToEvents ? (
          <View style={[STYLES.center, {marginTop: 15}]}>
            <Text
              style={[STYLES.fs1, STYLES.textCenter, STYLES.colorSecondary]}>
              Choose a <Text style={[STYLES.bold]}>date or dates</Text> and a{' '}
              <Text style={[STYLES.bold]}>service</Text> to add it as a location
              where your event will take place
            </Text>
            <View
              style={[
                STYLES.flexRow,
                STYLES.width100,
                {flexWrap: 'wrap', justifyContent: 'space-between'},
              ]}>
              {dates.map(date => {
                return (
                  <DateCard
                    active={selectedDates.includes(date.dateId)}
                    key={date.dateId}
                    date={date}
                    onClick={onDatePress(date)}
                  />
                );
              })}
            </View>
          </View>
        ) : null}

        <View style={[STYLES.flexCol]}>
          {eventServiceLoading || userServiceLoad || publicServiceLoad ? (
            <View style={[STYLES.width100, STYLES.center, STYLES.mv20]}>
              <Loading color={COLORS.secondary} size={STYLES.fs3.fontSize} />
            </View>
          ) : (
            showService.map(service => {
              return (
                <ServiceCard
                  disabled={admittedServiceIds.includes(service.serviceId)}
                  active={selectedService?.serviceId === service.serviceId}
                  key={service.serviceId}
                  service={service}
                  onPress={onServicePress(service)}
                />
              );
            })
          )}
        </View>

        <View style={[{height: 75}]} />
      </ScrollView>

      {isAddingToEvents ? (
        <View style={[STYLES.center, STYLES.ph30]}>
          <BorderButton
            loading={eventServiceLoading}
            onPress={submit}
            text="Add Service"
          />
        </View>
      ) : null}
    </View>
  );
};
