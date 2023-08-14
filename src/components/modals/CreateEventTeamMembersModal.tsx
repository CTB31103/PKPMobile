import {Text, View} from 'react-native';
import {SlideUpModal} from './SlideUpModal';
import {STYLES, ScreenWidth} from '../../Styles';
import {BorderButton} from '../buttons';
import {Separator} from '../separators';
import {
  useCreateEventTeamMember,
  useErrorMessage,
  useInit,
  useSuccess,
  useTimeout,
} from '../../hooks';
import {DateCard} from '../cards';
import {CreateEventTeamMembersModalProps} from '../../navigation';
import {useSaveToast} from '../../hooks/useSaveToast';
import {stringify} from '../../utils';
import {Loading} from '../Icons';
import {useEffect} from 'react';

export const CreateEventTeamMembersModal = ({
  navigation,
  route,
}: CreateEventTeamMembersModalProps) => {
  const user = route.params.user;
  const saveToast = useSaveToast();
  const {
    showDates,
    selectedDates,
    selectDate,

    selectedUser,
    selectUserChange,
    selectUser,

    setIsRemoving,

    loading,
    submit,
    success,
    error,
    generateError,
  } = useCreateEventTeamMember({
    selectedMember: route.params.user,
    selectedRole: route.params.role,
    logs: true,
  });

  // const [setTimeout, runTimeout] = useTimeout();

  useInit(() => {
    setIsRemoving(true);
    // if (!selectedUser?.userId) selectUser(route.params.user);
    // console.log(`Selected User: ${selectedUser?.userId}`);
  });

  useSuccess(success, () => {
    if (!success) return;

    saveToast(`Event Saved`);
    closeModal();
  });

  useErrorMessage({error, generateMessage: generateError});

  const selectedDateIds = selectedDates.map(date => date.dateId);

  const closeModal = () => {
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
            {selectedUser?.userName}
          </Text>
          <Text style={[STYLES.fs1, STYLES.textCenter, STYLES.colorSecondary]}>
            {selectedUser?.firstName} {selectedUser?.lastName}
          </Text>
          <Separator style={{marginBottom: 0}} />
        </View>

        <View
          style={[
            STYLES.width100,
            STYLES.flexRow,

            showDates.length > 1
              ? {justifyContent: 'space-between'}
              : STYLES.center,
          ]}>
          {showDates.map(date => {
            return (
              <DateCard
                active={selectedDateIds.includes(date.dateId)}
                key={date.dateId}
                onClick={() => selectDate(date)}
                date={date}
              />
            );
          })}
        </View>

        <View style={[STYLES.width100, STYLES.center]}>
          <BorderButton
            loading={loading}
            text={selectedDates.length > 0 ? "Remove Service's Dates" : 'Close'}
            onPress={selectedDates.length == 0 ? closeModal : submit}
            styles={{both: {root: {marginBottom: 0}}}}
          />
        </View>
      </View>
    </SlideUpModal>
  );
};
