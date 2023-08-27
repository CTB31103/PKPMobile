import {ScrollView, Text, View} from 'react-native';
import {COLORS, STYLES} from '../Styles';
import {useDrawerStatus} from '@react-navigation/drawer';
import {
  useCreateEventVenue,
  useErrorMessage,
  useGetDraft,
  useInit,
  useSetHeader,
  useTimeout,
} from '../hooks';
import {CreateEventVenuesProps} from '../navigation';
import {
  BorderButton,
  DateCard,
  Loading,
  Statistic,
  VenueCard,
} from '../components';
import {TitleHeader} from '../components/separators';
import {IEventDate, IVenue} from '../interfaces';
import {useEffect} from 'react';
import {EmitterEvents, EventEmitter, stringify} from '../utils';

export const CreateEventVenuePage = ({
  route,
  navigation,
}: CreateEventVenuesProps) => {
  const routeDraftId = route.params?.draftId;
  const draftId = route.params?.draftId;
  const drawerStatus = useDrawerStatus();
  const isOpen = drawerStatus === 'open';
  useGetDraft(draftId, false);
  useSetHeader(
    {
      title: 'Create Event',
      subTitle: 'Event Venues',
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
    selectDate,
    setSelectedDates,
    selectVenue,
    setIsRemoving,

    selectedVenue,
    selectedDates,
    showDates,
    disabledDates,
    showDatesChange,
    dates,
    admittedVenues,
    eventVenueLoading,
    usersLoading,
    publicLoading,
    error,
  } = useCreateEventVenue();
  useInit(
    () => {
      setSelectedDates([]);
      EventEmitter.subscribe(
        EmitterEvents.CreateEventVenueModalClose,
        onModalClose,
      );
    },
    () => {
      EventEmitter.unsubscribe(EmitterEvents.CreateEventVenueModalClose);
    },
  );
  useEffect(() => {
    if (!navigation.isFocused()) return;
    if (!selectedVenue) return;
    if (showDates.length == 0) return;
    openRemoveModal(selectedVenue, showDates);
  }, [showDatesChange]);

  useErrorMessage({
    error,
    generateMessage: key => {
      if (key === 'publicVenues')
        return 'Could not get venues, please try again later';
      if (key === 'userVenues')
        return 'Could not get venues, please try again later';
      if (key === 'selectDates')
        return 'Must select at least one date to submit';
      if (key === 'selectVenue') return 'Must select a venue to submit';

      if (key === 'event')
        return 'Missing Event, please come back to this page later';
      if (key === 'socket') return 'No connection, please try again later';
      if (key === 'user') return 'Must be a member to access';
      return '';
    },
  });

  const openRemoveModal = (venue: IVenue, dates: IEventDate[]) => {
    navigation.navigate('CreateEventVenuesModal', {
      dates,
      venue,
    });
  };
  const onModalClose = () => {
    selectVenue(null);
    setIsRemoving(false);
  };
  const goToAddUserVenue = () => {
    navigation.navigate('UserVenues', {
      dates: selectedDates,
      fromTickets: false,
    });
  };
  const goToAddEventServices = () => {
    let params = draftId ? {draftId} : undefined;
    navigation.navigate(`CreateServices`, params);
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
            Add Venues
          </Text>
          <Text
            style={[
              STYLES.fs1,
              STYLES.textCenter,
              STYLES.colorSecondary,
              {marginBottom: 10},
            ]}>
            Tell your customers where your event will be held. You can choose to
            <Text style={[STYLES.bold]}>select</Text> your own{' '}
            <Text style={[STYLES.bold]}>venue</Text> or search registered{' '}
            <Text style={[STYLES.bold]}>Venue Hosts</Text> and choose a venue to{' '}
            <Text style={[STYLES.bold]}>invite</Text>. Any dates left unassigned
            a venue will be available for application by a venue host which can
            be <Text style={[STYLES.bold]}>reviewed and accepted by you.</Text>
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
                disabled={disabledDates.includes(date.dateId)}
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
            title="Select From My Venues"
            icon={pressed => ({
              name: 'right',
              color: pressed ? 'primary' : 'secondary',
            })}
            onPress={goToAddUserVenue}
          />
          <Statistic
            title="Invite Venue Host"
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
          title="Admitted Venues"
        />

        <View style={[STYLES.flexRow, {flexWrap: 'wrap'}]}>
          {eventVenueLoading || usersLoading || publicLoading ? (
            <View style={[STYLES.width100, STYLES.center, STYLES.mv20]}>
              <Loading color={COLORS.secondary} size={STYLES.fs3.fontSize} />
            </View>
          ) : (
            admittedVenues.map(venue => {
              return (
                <VenueCard
                  key={venue.venueId}
                  onPress={() => {
                    setIsRemoving(true);
                    selectVenue(venue);
                  }}
                  venue={venue}
                />
              );
            })
          )}
        </View>

        <View style={{height: 75}} />
      </ScrollView>

      <View style={[STYLES.center, STYLES.ph30]}>
        <BorderButton text="Next" onPress={goToAddEventServices} />
      </View>
    </View>
  );
};
