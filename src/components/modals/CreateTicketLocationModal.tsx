import {View} from 'react-native';
import {CreateTicketLocationModalProps} from '../../navigation';
import {SlideUpModal} from './SlideUpModal';
import {STYLES, ScreenWidth} from '../../Styles';
import {VenueHeader} from '../layout';
import {BorderButton} from '../buttons';
import {
  useCreateEventTickets,
  useErrorMessage,
  useInit,
  useSuccess,
} from '../../hooks';
import {NumberInput} from '../inputs';
import {useAppProvider, useEvent} from '../../providers';
import {useSaveToast} from '../../hooks/useSaveToast';
import {stringify} from '../../utils';

export const CreateTicketLocationModal = ({
  navigation,
  route,
}: CreateTicketLocationModalProps) => {
  const routeVenue = route.params.venue;
  const isAccepting = route.params.isAccepting;
  const {event} = useEvent();
  const saveMessage = useSaveToast();
  const {setSafeAreaTopColor} = useAppProvider();

  const {
    maxPrice,
    setMaxPrice,
    minPrice,
    setMinPrice,
    submitEventLocation,
    locationSuccess,
    locationLoading,
    error,
    generateError,
    selectVenue,
    selectedVenue,
    accept,
    unaccept,
  } = useCreateEventTickets();

  useInit(() => {
    if (stringify(selectedVenue) !== stringify(routeVenue))
      selectVenue(routeVenue);

    if (isAccepting) accept();
    else unaccept();
  });

  useErrorMessage({error, generateMessage: generateError});

  useSuccess(locationSuccess, () => {
    if (!event) return;
    if (!locationSuccess) return;

    saveMessage(`Event Saved`);

    goToEventTickets();
  });

  const goToEventTickets = () => {
    if (!event) return;

    setSafeAreaTopColor('white');

    navigation.navigate(`CreateEvent`, {
      screen: 'Stack',
      params: {
        screen: 'CreateTickets',
        params: {
          draftId: event.draftId,
        },
      },
    });
  };

  const closeModal = () => {
    setSafeAreaTopColor('white');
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
        <VenueHeader onClose={closeModal} venue={routeVenue} />

        <View style={[STYLES.center]}>
          <NumberInput
            disabled={!isAccepting}
            placeHolder="Max Ticket Price"
            number={maxPrice}
            setNumber={setMaxPrice}
          />
          <NumberInput
            disabled={!isAccepting}
            placeHolder="Min Ticket Price"
            number={minPrice}
            setNumber={setMinPrice}
          />
        </View>

        <View style={[STYLES.width100, STYLES.center]}>
          <BorderButton
            loading={locationLoading}
            text={`Add Venue`}
            onPress={submitEventLocation}
            styles={{both: {root: {marginBottom: 0}}}}
          />
        </View>
      </View>
    </SlideUpModal>
  );
};
