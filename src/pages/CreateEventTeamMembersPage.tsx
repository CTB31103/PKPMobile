import {ScrollView, Text, View} from 'react-native';
import {useEvent} from '../providers';
import {CreateTeamMembersProps} from '../navigation';
import {useDrawerStatus} from '@react-navigation/drawer';
import {useCreateEventTeamMember, useGetDraft, useSetHeader} from '../hooks';
import {STYLES} from '../Styles';
import {
  BorderButton,
  DateCard,
  EventTeamMemberRow,
  OptionInput,
  Statistic,
} from '../components';
import {EventTeamMemberRole, IUser} from '../interfaces';
import {capitalizeWords} from '../utils';

export const CreateEventTeamMembersPage = ({
  navigation,
  route,
}: CreateTeamMembersProps) => {
  const {event} = useEvent();
  const draftId = route.params?.draftId ?? event?.draftId;
  const drawerStatus = useDrawerStatus();
  const isOpen = drawerStatus === 'open';
  useGetDraft(draftId, false);
  useSetHeader(
    {
      title: 'Create Event',
      subTitle: 'Event Team',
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
    allDates,
    selectedDates,
    allLoading,
    allRoles,
    showDates,
    selectDate,
    selectRole,
    selectedRole,
    performers,
    promoters,
    sponsors,
    ticketScanners,
  } = useCreateEventTeamMember();

  const onUserPress = (role: EventTeamMemberRole) => (user: IUser) => () => {
    if (!selectedRole) return;
    navigation.navigate(`CreateEventTeamMembersModal`, {
      user,
      role,
    });
  };

  const goToCreatedMembers = (role?: EventTeamMemberRole) => {
    navigation.navigate(`CreatedUsers`, {
      dates: selectedDates,
      role: role ?? selectedRole,
    });
  };

  const goToCreateEventTickets = () => {
    navigation.navigate(
      `CreateTickets`,
      draftId
        ? {
            draftId,
          }
        : undefined,
    );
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
            Add Team Members
          </Text>
          <Text
            style={[
              STYLES.fs1,
              STYLES.textCenter,
              STYLES.colorSecondary,
              {marginBottom: 10},
            ]}>
            Tell your customers who is at your event. You can choose to select a
            member previously specified in another of your events or invite a
            member already registered with Pakapala.
          </Text>
        </View>

        <View
          style={[
            STYLES.flexRow,
            {flexWrap: 'wrap', justifyContent: 'space-between'},
          ]}>
          {allDates.map(date => {
            return (
              <DateCard
                // disabled={disabledDates.includes(date.dateId)}
                active={selectedDates
                  .map(date => date.dateId)
                  .includes(date.dateId)}
                key={date.dateId}
                date={date}
                onClick={() => selectDate(date)}
              />
            );
          })}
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

        <View>
          <Statistic
            title="Select From Created Members"
            icon={pressed => ({
              name: 'right',
              color: pressed ? 'primary' : 'secondary',
            })}
            onPress={goToCreatedMembers}
          />
          <Statistic
            title="Invite Members"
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

        <EventTeamMemberRow
          title="Admitted Performers"
          team={performers}
          loading={allLoading}
          onTeamPress={onUserPress(EventTeamMemberRole.Performers)}
          onAdd={() => goToCreatedMembers(EventTeamMemberRole.Performers)}
        />

        <EventTeamMemberRow
          title="Admitted Promoters"
          team={promoters}
          loading={allLoading}
          onTeamPress={onUserPress(EventTeamMemberRole.Promoters)}
          onAdd={() => goToCreatedMembers(EventTeamMemberRole.Promoters)}
        />

        <EventTeamMemberRow
          title="Admitted Sponsors"
          team={sponsors}
          loading={allLoading}
          onTeamPress={onUserPress(EventTeamMemberRole.Sponsors)}
          onAdd={() => goToCreatedMembers(EventTeamMemberRole.Sponsors)}
        />

        <EventTeamMemberRow
          title="Admitted Ticket Scanners"
          team={ticketScanners}
          loading={allLoading}
          onTeamPress={onUserPress(EventTeamMemberRole.TicketScanners)}
          onAdd={() => goToCreatedMembers(EventTeamMemberRole.TicketScanners)}
        />

        <View style={{height: 75}} />
      </ScrollView>
      <View style={[STYLES.center, STYLES.ph30]}>
        <BorderButton text="Next" onPress={goToCreateEventTickets} />
      </View>
    </View>
  );
};
