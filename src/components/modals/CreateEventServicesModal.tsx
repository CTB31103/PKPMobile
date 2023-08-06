import {Text, View} from 'react-native';
import {CreateEventServicesModalProps} from '../../navigation';
import {
  useCreateEventService,
  useErrorMessage,
  useInit,
  useSuccess,
  useToast,
} from '../../hooks';
import {SlideUpModal} from './SlideUpModal';
import {STYLES, ScreenWidth} from '../../Styles';
import {Separator} from '../separators';
import {DateCard} from '../cards';
import {BorderButton} from '../buttons';
import {EmitterEvents, EventEmitter, sentanceShortener} from '../../utils';

export const CreateEventServicesModal = ({
  navigation,
  route,
}: CreateEventServicesModalProps) => {
  const dates = route.params.dates;
  const service = route.params.service;

  const {successMessage} = useToast();

  const {
    selectedDates,
    selectDate,

    userServiceLoad,
    eventServiceLoading,
    publicServiceLoad,

    eventServiceSuccess,

    selectService,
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
  useInit(() => {
    selectService(service);
    setIsRemoving(true);
  });

  useSuccess(eventServiceSuccess, () => {
    if (!eventServiceSuccess) return;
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

  const closeModal = () => {
    console.log(`Hello`);
    if (selectedDates.length <= 0) return goBack();
    submit();
  };

  const goBack = () => {
    console.log(`Good Bye`);
    EventEmitter.dispatch(EmitterEvents.CreateEventServiceModalClose);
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
            {service.title}
          </Text>
          <Text style={[STYLES.fs1, STYLES.textCenter, STYLES.colorSecondary]}>
            {sentanceShortener(service.desc, 30)}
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
            loading={
              userServiceLoad || eventServiceLoading || publicServiceLoad
            }
            text={selectedDates.length > 0 ? "Remove Service's Dates" : 'Close'}
            onPress={closeModal}
            styles={{both: {root: {marginBottom: 0}}}}
          />
        </View>
      </View>
    </SlideUpModal>
  );
};
