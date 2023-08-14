import {ScrollView, Text, View} from 'react-native';
import {
  useCreateEventService,
  useErrorMessage,
  useGetDraft,
  useInit,
  useSetHeader,
} from '../hooks';
import {useDrawerStatus} from '@react-navigation/drawer';
import {CreateEventServicesProps} from '../navigation';
import {COLORS, STYLES} from '../Styles';
import {
  BorderButton,
  DateCard,
  Loading,
  ServiceCard,
  Statistic,
  TitleHeader,
} from '../components';
import {IEventDate, IService} from '../interfaces';
import {EmitterEvents, EventEmitter} from '../utils';
import {useEffect} from 'react';
import {useEvent} from '../providers';

export const CreateEventServicePage = ({
  navigation,
  route,
}: CreateEventServicesProps) => {
  const {event} = useEvent();
  const draftId = route.params?.draftId ?? event?.draftId;
  const drawerStatus = useDrawerStatus();
  const isOpen = drawerStatus === 'open';
  useGetDraft(draftId, false);
  useSetHeader(
    {
      title: 'Create Event',
      subTitle: 'Event Services',
      icon1: {
        name: isOpen ? 'close' : 'menue',
        hidden: false,
        onPress: () => {
          navigation.toggleDrawer();
        },
      },

      icon4: {
        hidden: true,
      },
    },
    [isOpen],
    0,
  );

  const {
    showDates,
    showDatesChange,
    dates,
    disabledDates,
    selectedDates,
    selectDate,
    setSelectedDates,

    setIsRemoving,

    eventServiceLoading,
    userServiceLoad,
    publicServiceLoad,

    admittedServices,
    selectedService,
    selectService,

    error,
  } = useCreateEventService();

  useInit(
    () => {
      setSelectedDates([]);
      EventEmitter.subscribe(
        EmitterEvents.CreateEventServiceModalClose,
        onModalClose,
      );
    },
    () => {
      EventEmitter.unsubscribe(EmitterEvents.CreateEventServiceModalClose);
    },
  );

  useEffect(() => {
    if (!navigation.isFocused()) return;
    if (!selectedService) return;
    if (showDates.length == 0) return;
    openRemoveModal(selectedService, showDates);
  }, [showDatesChange]);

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

  const openRemoveModal = (service: IService, dates: IEventDate[]) => {
    navigation.navigate('CreateEventServicesModal', {
      dates,
      service,
    });
  };
  const onModalClose = () => {
    selectService(null);
    setIsRemoving(false);
  };

  const onServicePress = (service: IService) => () => {
    setIsRemoving(true);
    selectService(service);
  };

  const goToAddUserServices = () => {
    navigation.navigate(`UserServices`, {
      dates: selectedDates,
    });
    setSelectedDates([]);
  };

  const goToAddEventTeamMembers = () => {
    let params = draftId ? {draftId} : undefined;
    navigation.navigate(`CreateTeamMembers`, params);
  };

  return (
    <View style={[STYLES.page]}>
      <ScrollView style={[STYLES.ph30, STYLES.pv15]}>
        <View style={[STYLES.center]}>
          <Text
            style={[
              STYLES.fs2,
              STYLES.textCenter,
              STYLES.bold,
              STYLES.colorSecondary,
              {marginBottom: 10},
            ]}>
            Add Services
          </Text>
          <Text
            style={[
              STYLES.fs1,
              STYLES.textCenter,
              STYLES.colorSecondary,
              {marginBottom: 10},
            ]}>
            Tell your customers what shops/services will be at your event/ can
            be purchased at your event. You can choose to{' '}
            <Text style={[STYLES.bold]}>select</Text> your own
            <Text style={[STYLES.bold]}>services</Text> or search registered
            services and choose to <Text style={[STYLES.bold]}>invite</Text> the
            provider to your event.
          </Text>
        </View>

        <View
          style={[
            STYLES.flexRow,
            {flexWrap: 'wrap', justifyContent: 'space-between'},
          ]}>
          {dates.map(date => {
            return (
              <DateCard
                // disabled={disabledDates.includes(date.dateId)}
                active={selectedDates.includes(date.dateId)}
                key={date.dateId}
                date={date}
                onClick={() => selectDate(date.dateId)}
              />
            );
          })}
        </View>

        <View>
          <Statistic
            title="Select From My Services"
            icon={pressed => ({
              name: 'right',
              color: pressed ? 'primary' : 'secondary',
            })}
            onPress={goToAddUserServices}
          />
          <Statistic
            title="Invite Service Host"
            icon={pressed => ({
              name: 'right',
              color: pressed ? 'primary' : 'secondary',
            })}
            onPress={() => {}}
          />
          <Statistic
            title="Solicitation Settings"
            icon={pressed => ({
              name: 'right',
              color: pressed ? 'primary' : 'secondary',
            })}
            onPress={() => {}}
          />
        </View>

        <TitleHeader
          styles={{root: {marginBottom: 0}}}
          title="Admitted Services"
        />

        <View style={[STYLES.flexCol]}>
          {eventServiceLoading || userServiceLoad || publicServiceLoad ? (
            <View style={[STYLES.width100, STYLES.center, STYLES.mv20]}>
              <Loading color={COLORS.secondary} size={STYLES.fs3.fontSize} />
            </View>
          ) : (
            admittedServices.map(service => {
              return (
                <ServiceCard
                  // disabled={admittedServiceIds.includes(service.serviceId)}
                  // active={selectedService?.serviceId === service.serviceId}
                  key={service.serviceId}
                  service={service}
                  onPress={onServicePress(service)}
                />
              );
            })
          )}
        </View>

        <View style={{height: 75}} />
      </ScrollView>
      <View style={[STYLES.center, STYLES.ph30]}>
        <BorderButton text="Next" onPress={goToAddEventTeamMembers} />
      </View>
    </View>
  );
};
