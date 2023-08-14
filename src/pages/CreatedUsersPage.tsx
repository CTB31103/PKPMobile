import {ScrollView, Text, View} from 'react-native';
import {CreatedUsersProps} from '../navigation';
import {
  useCreateEventTeamMember,
  useErrorMessage,
  useInit,
  useSetHeader,
  useSuccess,
  useToast,
} from '../hooks';
import {COLORS, STYLES} from '../Styles';
import {
  BorderButton,
  DateCard,
  Loading,
  OptionInput,
  UserCard,
} from '../components';
import {EventTeamMemberRole, IEventDate, IUser} from '../interfaces';
import {capitalizeWords, stringify} from '../utils';
import {useEffect} from 'react';
import {useSaveToast} from '../hooks/useSaveToast';

export const CreatedUsersPage = ({navigation, route}: CreatedUsersProps) => {
  const routeDates = route.params.dates;
  const routeRole = route.params?.role;
  const saveMessage = useSaveToast();
  useSetHeader(
    {
      title: 'Create Event',
      subTitle: 'Select Created Member',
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
        onPress: () => goToCreateNewMember(),
        hidden: false,
      },
    },
    [],
    0,
  );

  const {
    allDates,
    selectedDates,
    selectDate,

    allRoles,
    selectRole,
    selectedRole,

    selectUser,
    selectedUser,

    createdTeamMembers,
    allLoading,
    loading,
    submit,
    success,
    error,
    generateError,
  } = useCreateEventTeamMember({
    selectedDates: routeDates,
    selectedRole: routeRole,
  });

  useSuccess(success, () => {
    if (!success) return;

    saveMessage(`Event Saved`);
    navigation.goBack();
  });

  useErrorMessage({error, generateMessage: generateError});

  const selectedDateIds = selectedDates.map(date => date.dateId);

  const goToCreateNewMember = () => {
    navigation.navigate(`CreateTeamMember`);
  };

  const onDatePress = (date: IEventDate) => () => {
    selectDate(date);
  };

  const onUserPress = (user: IUser) => () => {
    selectUser(user);
  };

  return (
    <View style={[STYLES.page]}>
      <ScrollView style={[STYLES.ph30]}>
        <View style={[STYLES.center, {marginTop: 15}]}>
          <Text style={[STYLES.fs1, STYLES.textCenter, STYLES.colorSecondary]}>
            Choose a <Text style={[STYLES.bold]}>date or dates</Text> and a{' '}
            <Text style={[STYLES.bold]}>member</Text> to add them as a team
            member apart of your event
          </Text>
          <View
            style={[
              STYLES.flexRow,
              STYLES.width100,
              {flexWrap: 'wrap', justifyContent: 'space-between'},
            ]}>
            {allDates.map(date => {
              return (
                <DateCard
                  active={selectedDateIds.includes(date.dateId)}
                  key={date.dateId}
                  date={date}
                  onClick={onDatePress(date)}
                />
              );
            })}
          </View>
        </View>

        <View>
          <OptionInput
            styles={{root: {marginTop: 0, marginBottom: 15}}}
            placeHolder="Selected Role"
            options={allRoles.map(role => ({
              key: role,
              text: capitalizeWords(role),
              value: role,
            }))}
            value={selectedRole ?? ''}
            setValue={val => selectRole(val as EventTeamMemberRole)}
          />
        </View>

        <View style={[STYLES.flexRow, STYLES.flexWrap]}>
          {allLoading ? (
            <View style={[STYLES.width100, STYLES.center, STYLES.mv20]}>
              <Loading color={COLORS.secondary} size={STYLES.fs3.fontSize} />
            </View>
          ) : (
            createdTeamMembers.map(member => {
              return (
                <UserCard
                  // disabled={admittedServiceIds.includes(member.memberId)}
                  active={selectedUser?.userId === member.userId}
                  key={member.userId}
                  user={member}
                  onPress={onUserPress(member)}
                />
              );
            })
          )}
        </View>

        <View style={[{height: 75}]} />
      </ScrollView>

      <View style={[STYLES.center, STYLES.ph30]}>
        <BorderButton loading={loading} onPress={submit} text="Add Member" />
      </View>
    </View>
  );
};
