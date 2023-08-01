import {Text, View} from 'react-native';
import {SlideUpModal} from './SlideUpModal';
import {STYLES, ScreenWidth} from '../../Styles';
import {CreateEventVenuesModalProps} from '../../navigation';
import {toFullAddress} from '../../shared/utils/AddressUtils';
import {Separator} from '../separators';
import {DateCard} from '../cards';
import {BorderButton} from '../buttons';
import {
  useCreateEventVenue,
  useErrorMessage,
  useInit,
  useSuccess,
  useToast,
} from '../../hooks';
import {EmitterEvents, EventEmitter} from '../../utils';

export const CreateEventVenuesModal = ({
  navigation,
  route,
}: CreateEventVenuesModalProps) => {
  const dates = route.params.dates;
  const venue = route.params.venue;
  const {successMessage} = useToast();
  const {
    selectDate,
    selectVenue,
    selectedDates,
    selectedVenue,
    eventVenueSuccess,
    submit,
    setIsRemoving,
    eventVenueLoading,
    publicLoading,
    usersLoading,
    error,
  } = useCreateEventVenue();
  useInit(() => {
    selectVenue(venue);
    setIsRemoving(true);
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
    goBack();
  });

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

  const closeModal = () => {
    if (selectedDates.length <= 0) return goBack();
    submit();
  };

  const goBack = () => {
    EventEmitter.dispatch(EmitterEvents.CreateEventVenueModalClose);
    navigation.goBack();
  };

  return (
    <SlideUpModal styles={STYLES.center}>
      <View
        style={[
          STYLES.bgLight,
          STYLES.flexCol,
          STYLES.center,
          STYLES.rad15,
          STYLES.ph15,
          STYLES.pv15,
          {
            width: ScreenWidth - 30,
          },
        ]}>
        <View style={[STYLES.center, STYLES.width100]}>
          <Text style={[STYLES.fs2, STYLES.bold, STYLES.colorSecondary]}>
            {venue.name}
          </Text>
          <Text style={[STYLES.fs1, STYLES.textCenter, STYLES.colorSecondary]}>
            {toFullAddress(venue.address)}
          </Text>
          <Separator style={{marginBottom: 0}} />
        </View>

        <View
          style={[
            STYLES.width100,
            STYLES.flexRow,

            dates.length > 1
              ? {justifyContent: 'space-between'}
              : STYLES.center,
          ]}>
          {dates.map(date => {
            return (
              <DateCard
                active={selectedDates.includes(date.dateId)}
                key={date.dateId}
                onClick={() => selectDate(date.dateId)}
                date={date}
              />
            );
          })}
        </View>

        <View style={[STYLES.width100, STYLES.center]}>
          <BorderButton
            loading={eventVenueLoading || publicLoading || usersLoading}
            text={selectedDates.length > 0 ? "Remove Venue's Dates" : 'Close'}
            onPress={closeModal}
            styles={{both: {root: {marginBottom: 0}}}}
          />
        </View>
      </View>
    </SlideUpModal>
  );
};
