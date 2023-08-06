import {DrawerScreenProps} from '@react-navigation/drawer';
import {
  CompositeScreenProps,
  NavigatorScreenParams,
} from '@react-navigation/native';
import {StackScreenProps} from '@react-navigation/stack';
import {IEventDate, IService, IVenue} from '../interfaces';

export type RootStackList = {
  SignUp?: {userId: string};
  StripeSignUp?: {userId: string};
  Login: undefined;
  AccountInfo: undefined;
  PaymentInfo: undefined;
  UserVenues:
    | {
        dates: string[];
      }
    | undefined;
  CreateVenue: {venue: IVenue} | undefined;
  UserServices:
    | {
        dates: string[];
      }
    | undefined;
  CreateService: {service: IService} | undefined;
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
