import {DrawerScreenProps} from '@react-navigation/drawer';
import {
  CompositeScreenProps,
  NavigatorScreenParams,
} from '@react-navigation/native';
import {StackScreenProps} from '@react-navigation/stack';

export type RootStackList = {
  SignUp?: {userId: string};
  StripeSignUp?: {userId: string};
  Login: undefined;
  AccountInfo: undefined;
  PaymentInfo: undefined;
  UserDrawer: NavigatorScreenParams<UserDrawerNavList>;
  AccountInfoModal: undefined;
  AddBankModal: undefined;
  AddCardModal: undefined;
  ScheduledEvents: undefined;
  CreateEvent: NavigatorScreenParams<CreateEventDrawerList>;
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

export type ScheduledEventsProps = StackScreenProps<
  RootStackList,
  'ScheduledEvents',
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
