import {useEvent} from '../../providers';
import {useServerArray} from './useServerArray';
import {useMustBeUserKind} from './useMustUserKind';
import {
  ALL_EVENT_TEAM_MEMBER_ROLES,
  EventTeamMemberRole,
  GUARDS,
  IEvent,
  IEventDate,
  IUser,
  JoinableSetterKey,
  UserKind,
} from '../interfaces';
import {useCallback, useState} from 'react';
import {useSelect} from './useSelect';
import {useSelectSingle} from './useSelectSingle';
import {useSocketCall} from './useSocketCall';
import {useLoadSuccess} from './useLoadSuccess';
import {useLog} from './useLog';
import {stringify} from '../utils';

const initialError = {
  user: false,
  event: false,

  selectedRole: false,
  selectedUser: false,

  server: '',
  publicUsers: '',
};

type InitialErrorType = typeof initialError;

type UseCreateEventTeamMemberProps = {
  selectedDates?: IEventDate[];
  selectedMember?: IUser;
  selectedRole?: EventTeamMemberRole;
  logs?: boolean;
};

export const useCreateEventTeamMember = (
  props?: UseCreateEventTeamMemberProps,
) => {
  const {logs} = props ?? {logs: false};
  const Log = useLog(logs);
  const {user, isMember, member} = useMustBeUserKind({
    kind: UserKind.Member,
  });
  const {event, setEvent} = useEvent();
  const setSocket = useSocketCall();

  const publicErrCb = (err: string) => {
    badCall(prev => ({...prev, publicUsers: err}));
  };

  const memberIds = isMember ? member.unclaimedUsers : [];
  const publicIds: string[] = useCallback(
    (ignoreIds: string[], ev?: IEvent) => {
      if (!ev) return [];

      let allIds: string[] = [];

      const loopThroughAccepted = (id: string) => {
        if (allIds.includes(id)) return;
        if (ignoreIds.includes(id)) return;
        allIds.push(id);
      };

      ev.dates.forEach(date => {
        date.performers.accepted.forEach(loopThroughAccepted);
        date.promoters.accepted.forEach(loopThroughAccepted);
        date.sponsors.accepted.forEach(loopThroughAccepted);
        date.ticketScanners.accepted.forEach(loopThroughAccepted);
      });

      return allIds;
    },
    [],
  )(memberIds, event);
  const {promoterIds, performerIds, sponsorIds, ticketScannerIds} = useCallback(
    (ev?: IEvent) => {
      const sponsorIds: string[] = [];
      const performerIds: string[] = [];
      const promoterIds: string[] = [];
      const ticketScannerIds: string[] = [];

      if (!ev)
        return {
          promoterIds,
          performerIds,
          sponsorIds,
          ticketScannerIds,
        };

      const addToArray = (arr: string[]) => (id: string) => {
        if (arr.includes(id)) return;
        arr.push(id);
      };

      ev.dates.forEach(date => {
        date.sponsors.accepted.forEach(addToArray(sponsorIds));
        date.performers.accepted.forEach(addToArray(performerIds));
        date.promoters.accepted.forEach(addToArray(promoterIds));
        date.ticketScanners.accepted.forEach(addToArray(ticketScannerIds));
      });

      return {
        promoterIds,
        performerIds,
        sponsorIds,
        ticketScannerIds,
      };
    },
    [],
  )(event);

  const [_allUsers, _allSetters, _allChange, _allreset, allLoading] =
    useServerArray({
      dest: 'users:get',
      guard: GUARDS.customer,
      data: {
        userIds: [...publicIds, ...memberIds],
      },
      errCb: publicErrCb,
    });

  const [allDates, selectedDates, selectDate, clearSelectDates] =
    useSelect<IEventDate>({
      selected: props?.selectedDates ?? [],
      from: event?.dates,
    });
  const [
    allUsers,
    selectedUser,
    selectUser,
    clearSelectUser,
    _allUsersChange,
    selectUserChange,
  ] = useSelectSingle<IUser>({
    from: _allUsers,
    selected: props?.selectedMember,
    // logs: true,
  });
  const [allRoles, selectedRole, selectRole, clearSelectRole] =
    useSelectSingle<EventTeamMemberRole>({
      from: ALL_EVENT_TEAM_MEMBER_ROLES,
      selected: props?.selectedRole ?? EventTeamMemberRole.Performers,
    });

  const populateIds = useCallback(
    (ids: string[], users: IUser[], debug?: string) => {
      let teamMembers: IUser[] = [];

      if (users.length == 0) return teamMembers;

      for (let id of ids) {
        let member = users.find(person => person.userId === id);

        if (!member) {
          continue;
        }

        teamMembers.push(member);
      }

      return teamMembers;
    },
    [],
  );

  const [isRemoving, setIsRemoving] = useState(false);
  const [loading, success, clearLoad, load, loadFinish] = useLoadSuccess();
  const [error, setError] = useState(initialError);

  const createdTeamMembers = populateIds(
    memberIds,
    allUsers,
    `createdTeamMembers`,
  );
  const promoters = populateIds(promoterIds, allUsers, `promoters`);
  const sponsors = populateIds(sponsorIds, allUsers, `sponsors`);
  const performers = populateIds(performerIds, allUsers, `performers`);
  const ticketScanners = populateIds(
    ticketScannerIds,
    allUsers,
    `ticketScanners`,
  );

  const showDates = useCallback(
    (dates: IEventDate[], selectType?: EventTeamMemberRole, user?: IUser) => {
      let returnDates: IEventDate[] = [];

      if (!selectType) return returnDates;
      if (!user) return returnDates;

      Log(`Creating Show Dates`, false);
      Log(`${user.userName}`, false);
      Log(`${selectType}`, false);
      Log(`${isRemoving}`, false);

      dates.forEach(date => {
        if (isRemoving && date[selectType].accepted.includes(user.userId))
          return returnDates.push(date);

        if (!isRemoving) returnDates.push(date);
      });

      Log(`${stringify(returnDates.map(date => date.dateId))}`);

      return returnDates;
    },
    [isRemoving],
  )(allDates, selectedRole, selectedUser);

  const submit = () => {
    clearLoad();
    setError(initialError);

    if (!user) return badCall(prev => ({...prev, user: true}));
    if (!event) return badCall(prev => ({...prev, event: true}));
    if (!selectedRole) return badCall(prev => ({...prev, selectedRole: true}));
    if (!selectedUser) return badCall(prev => ({...prev, selectedUser: true}));

    load();

    const successCall = (draft: IEvent) => {
      loadFinish();
      setEvent(draft);
    };

    const errCall = (err: string) => {
      clearLoad();
      badCall(prev => ({...prev, server: err}));
    };

    let setterKey: JoinableSetterKey = 'accepted';
    const data = {
      userId: user.userId,
      draftId: event.draftId,
      dateIds: selectedDates.map(date => date.dateId),
      adding: !isRemoving,
      setterKey,
      teamId: selectedUser.userId,
      teamRole: selectedRole,
    };

    setSocket('event:create:team', data, successCall, errCall);
  };

  const badCall = (cb: (prev: InitialErrorType) => InitialErrorType) => {
    setError(cb);
  };

  const generateError = (key: keyof InitialErrorType) => {
    if (key === 'user') return 'Internal Error';
    if (key === 'event') return 'Internal Error';

    if (key === 'selectedRole') return 'Must select a role';
    if (key === 'selectedUser') return 'Must select a user';
    return '';
  };

  return {
    allDates,
    showDates,
    selectedDates,
    selectDate,
    clearSelectDates,

    isRemoving,
    setIsRemoving,

    selectedUser,
    selectUser,
    selectUserChange,
    clearSelectUser,

    allRoles,
    selectedRole,
    selectRole,
    clearSelectRole,

    promoters,
    sponsors,
    performers,
    ticketScanners,

    createdTeamMembers,
    allLoading,

    submit,
    loading,
    success,
    clearLoad,
    error,
    generateError,
  };
};
