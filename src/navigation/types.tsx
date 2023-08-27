import {DrawerScreenProps} from '@react-navigation/drawer';
import {
  CompositeScreenProps,
  NavigatorScreenParams,
} from '@react-navigation/native';
import {StackScreenProps} from '@react-navigation/stack';
import {
  EventTeamMemberRole,
  IEventDate,
  IService,
  IUser,
  IVenue,
  VenueKind,
} from '../interfaces';

export type RootStackList = {
  SignUp?: {userId: string};
  StripeSignUp?: {userId: string};
  Login: undefined;
  AccountInfo: undefined;
  PaymentInfo: undefined;
  UserVenues:
    | {
        dates: string[];
        fromTickets: boolean;
      }
    | undefined;
  CreateVenue: {venue?: IVenue; venueKind: VenueKind};
  UserServices:
    | {
        dates: string[];
      }
    | undefined;
  CreateService: {service: IService} | undefined;
  CreatedUsers: {
    dates: IEventDate[];
    role?: EventTeamMemberRole;
  };

  CreateTeamMember: undefined;
  UserDrawer: NavigatorScreenParams<UserDrawerNavList>;
  ScheduledEvents: undefined;
  CreateEvent: NavigatorScreenParams<CreateEventDrawerList>;

  AccountInfoModal: undefined;
  AddBankModal: undefined;
  AddCardModal: undefined;
  CreateEventVenuesModal: {
    dates: IEventDate[];
    venue: IVenue;
  };
  CreateEventServicesModal: {
    dates: IEventDate[];
    service: IService;
  };
  CreateEventTeamMembersModal: {
    role: EventTeamMemberRole;
    user: IUser;
  };
  CreateTicketLocationModal: {
    venue: IVenue;
    isAccepting: boolean;
  };
};

export type UserDrawerNavList = {
  Home: undefined;
};

export type CreateEventDrawerList = {
  Stack: NavigatorScreenParams<CreateEventStackList>;
};

export type CreateEventStackList = {
  CreateInfo: {draftId: string} | undefined;
  CreateImages: {draftId: string} | undefined;
  CreateVenues: {draftId: string} | undefined;
  CreateServices: {draftId: string} | undefined;
  CreateTeamMembers: {draftId: string} | undefined;
  CreateTickets: {draftId: string} | undefined;
  CreateTicket: {draftId: string} | undefined;
};

/**
 * Root Stack Types
 */

export type StripeSignUpProps = StackScreenProps<
  RootStackList,
  'StripeSignUp',
  'RootStack'
>;

export type SignUpProps = StackScreenProps<
  RootStackList,
  'SignUp',
  'RootStack'
>;

export type LoginProps = StackScreenProps<RootStackList, 'Login', 'RootStack'>;

export type AccountInfoProps = StackScreenProps<
  RootStackList,
  'AccountInfo',
  'RootStack'
>;

export type PaymentInfoProps = StackScreenProps<
  RootStackList,
  'PaymentInfo',
  'RootStack'
>;

export type UserVenuesProps = StackScreenProps<
  RootStackList,
  'UserVenues',
  'RootStack'
>;

export type UserServicesProps = StackScreenProps<
  RootStackList,
  'UserServices',
  'RootStack'
>;

export type CreateVenueProps = StackScreenProps<
  RootStackList,
  'CreateVenue',
  'RootStack'
>;

export type CreateServiceProps = StackScreenProps<
  RootStackList,
  'CreateService',
  'RootStack'
>;

export type CreatedUsersProps = StackScreenProps<
  RootStackList,
  'CreatedUsers',
  'RootStack'
>;

export type CreateTeamMemberProps = StackScreenProps<
  RootStackList,
  'CreateTeamMember',
  'RootStack'
>;

export type ScheduledEventsProps = StackScreenProps<
  RootStackList,
  'ScheduledEvents',
  'RootStack'
>;

export type AccountInfoModalProps = StackScreenProps<
  RootStackList,
  'AccountInfoModal',
  'RootStack'
>;

export type AddCardModalProps = StackScreenProps<
  RootStackList,
  'AddCardModal',
  'RootStack'
>;

export type AddBankModalProps = StackScreenProps<
  RootStackList,
  'AddBankModal',
  'RootStack'
>;

export type CreateEventVenuesModalProps = StackScreenProps<
  RootStackList,
  'CreateEventVenuesModal',
  'RootStack'
>;

export type CreateEventServicesModalProps = StackScreenProps<
  RootStackList,
  'CreateEventServicesModal',
  'RootStack'
>;

export type CreateEventTeamMembersModalProps = StackScreenProps<
  RootStackList,
  'CreateEventTeamMembersModal',
  'RootStack'
>;

export type CreateTicketLocationModalProps = StackScreenProps<
  RootStackList,
  'CreateTicketLocationModal',
  'RootStack'
>;

/**
 * User Drawer Nav Types
 */

export type HomeProps = CompositeScreenProps<
  DrawerScreenProps<UserDrawerNavList, 'Home', 'Drawer'>,
  StackScreenProps<RootStackList>
>;

/**
 * Create Event Stack Nav Types
 */

export type CreateInfoProps = CompositeScreenProps<
  StackScreenProps<CreateEventStackList, 'CreateInfo', 'CreateEventStack'>,
  CompositeScreenProps<
    DrawerScreenProps<CreateEventDrawerList, 'Stack', 'CreateDrawer'>,
    StackScreenProps<RootStackList>
  >
>;

export type CreateImagesProps = CompositeScreenProps<
  StackScreenProps<CreateEventStackList, 'CreateImages', 'CreateEventStack'>,
  CompositeScreenProps<
    DrawerScreenProps<CreateEventDrawerList, 'Stack', 'CreateDrawer'>,
    StackScreenProps<RootStackList>
  >
>;

export type CreateEventVenuesProps = CompositeScreenProps<
  StackScreenProps<CreateEventStackList, 'CreateVenues', 'CreateEventStack'>,
  CompositeScreenProps<
    DrawerScreenProps<CreateEventDrawerList, 'Stack', 'CreateDrawer'>,
    StackScreenProps<RootStackList>
  >
>;

export type CreateEventServicesProps = CompositeScreenProps<
  StackScreenProps<CreateEventStackList, 'CreateServices', 'CreateEventStack'>,
  CompositeScreenProps<
    DrawerScreenProps<CreateEventDrawerList, 'Stack', 'CreateDrawer'>,
    StackScreenProps<RootStackList>
  >
>;

export type CreateTeamMembersProps = CompositeScreenProps<
  StackScreenProps<
    CreateEventStackList,
    'CreateTeamMembers',
    'CreateEventStack'
  >,
  CompositeScreenProps<
    DrawerScreenProps<CreateEventDrawerList, 'Stack', 'CreateDrawer'>,
    StackScreenProps<RootStackList>
  >
>;

export type CreateTicketsProps = CompositeScreenProps<
  StackScreenProps<CreateEventStackList, 'CreateTickets', 'CreateEventStack'>,
  CompositeScreenProps<
    DrawerScreenProps<CreateEventDrawerList, 'Stack', 'CreateDrawer'>,
    StackScreenProps<RootStackList>
  >
>;

export type CreateTicketProps = CompositeScreenProps<
  StackScreenProps<CreateEventStackList, 'CreateTicket', 'CreateEventStack'>,
  CompositeScreenProps<
    DrawerScreenProps<CreateEventDrawerList, 'Stack', 'CreateDrawer'>,
    StackScreenProps<RootStackList>
  >
>;
