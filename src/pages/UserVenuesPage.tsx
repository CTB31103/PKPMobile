import {ScrollView, Text, View} from 'react-native';
import {COLORS, STYLES} from '../Styles';
import {UserVenuesProps} from '../navigation';
import {
  useCreateEventTickets,
  useCreateEventVenue,
  useCreateTicketLocation,
  useErrorMessage,
  useHostToTicketVenue,
  useInit,
  useSetHeader,
  useSuccess,
  useToast,
} from '../hooks';
import {BorderButton, DateCard, Loading, VenueCard} from '../components';
import {IEventDate, IVenue, VenueKind} from '../interfaces';
import {useEffect} from 'react';
import {stringify} from '../utils';

export const UserVenuesPage = ({navigation, route}: UserVenuesProps) => {
  const fromTickets = route.params?.fromTickets;
  const routeDates = route.params?.dates;
  const isAddingToEvents = routeDates === undefined ? false : true;
  const {successMessage} = useToast();
  useSetHeader(
    {
      title: isAddingToEvents ? 'Create Event' : 'My Venues',
      subTitle: isAddingToEvents ? 'Select My Venues' : undefined,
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
        onPress: () => goToCreateVenue(),
        hidden: false,
      },
    },
    [],
    0,
  );

  const {
    nonAdmittedUserVenues,
    userVenues,
    eventVenueLoading,
    usersLoading,
    publicLoading,
    dates,
    disabledDates,
    selectedDates,
    selectedVenue,
    eventVenueSuccess,
    error,

    setIsRemoving,
    selectVenue,
    selectDate,
    setSelectedDates,
    submit,
  } = useCreateEventVenue();

  const {userVenues: userTicketVenues} = useCreateEventTickets();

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

  let showVenues = fromTickets ? userTicketVenues : userVenues;

  useInit(() => {
    init();
  });

  useSuccess(eventVenueSuccess, () => {
    if (!eventVenueSuccess) return;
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
    navigation.goBack();
  });

  useEffect(() => {
    showVenues = showVenues.reverse();
  }, [userVenues.length]);

  const init = () => {
    if (!isAddingToEvents || !routeDates) return;
    setSelectedDates(routeDates);
  };

  const onVenuePress = (venue: IVenue) => () => {
    if (fromTickets) return goToTicketLocationModal(venue);

    setIsRemoving(false);
    if (selectedVenue?.venueId === venue.venueId) selectVenue(null);
    else selectVenue(venue);
  };

  const onDatePress = (date: IEventDate) => () => selectDate(date.dateId);

  const goToCreateVenue = (venue?: IVenue) => {
    const params = {
      venueKind: fromTickets ? VenueKind.TicketVenu : VenueKind.HostVenu,
      venue,
    };
    navigation.navigate('CreateVenue', params);
  };

  const goToTicketLocationModal = (venue: IVenue) => {
    navigation.navigate(`CreateTicketLocationModal`, {
      venue,
      isAccepting: true,
    });
  };

  return (
    <View style={[STYLES.page, STYLES.bgOffLight]}>
      <ScrollView style={[STYLES.ph30]}>
        {isAddingToEvents ? (
          <View style={[STYLES.center, {marginTop: 15}]}>
            <Text
              style={[STYLES.fs1, STYLES.textCenter, STYLES.colorSecondary]}>
              Choose a
              {fromTickets ? (
                ``
              ) : (
                <Text>
                  <Text style={[STYLES.bold]}>date or dates</Text> and a
                </Text>
              )}{' '}
              <Text style={[STYLES.bold]}>venue</Text> to add it as a location
              where your{' '}
              {fromTickets
                ? `customers can purchase tickets`
                : `event will take place`}
            </Text>
            {!fromTickets ? (
              <View
                style={[
                  STYLES.flexRow,
                  STYLES.width100,
                  {flexWrap: 'wrap', justifyContent: 'space-between'},
                ]}>
                {dates.map(date => {
                  return (
                    <DateCard
                      disabled={disabledDates.includes(date.dateId)}
                      active={selectedDates.includes(date.dateId)}
                      key={date.dateId}
                      date={date}
                      onClick={onDatePress(date)}
                    />
                  );
                })}
              </View>
            ) : null}
          </View>
        ) : null}

        <View style={[STYLES.flexRow, {flexWrap: 'wrap'}]}>
          {eventVenueLoading || usersLoading || publicLoading ? (
            <View style={[STYLES.width100, STYLES.center, STYLES.mv20]}>
              <Loading color={COLORS.secondary} size={STYLES.fs3.fontSize} />
            </View>
          ) : (
            showVenues.map(venue => {
              return (
                <VenueCard
                  active={selectedVenue?.venueId === venue.venueId}
                  key={venue.venueId}
                  onPress={onVenuePress(venue)}
                  venue={venue}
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
            loading={eventVenueLoading}
            onPress={submit}
            text="Add Venue"
          />
        </View>
      ) : null}
    </View>
  );
};
