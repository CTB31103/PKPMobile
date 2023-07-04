import {DrawerScreenProps} from '@react-navigation/drawer';
import {
  CompositeScreenProps,
  NavigatorScreenParams,
  ParamListBase,
} from '@react-navigation/native';
import {StackScreenProps} from '@react-navigation/stack';

export type RootStackList = {
  SignUp?: {userId: string};
  StripeSignUp?: {userId: string};
  Login: undefined;
  AccountInfo: undefined;
  PaymentInfo: undefined;
  Drawer: NavigatorScreenParams<DrawerNavList>;
  AccountInfoModal: undefined;
  AddBankModal: undefined;
  AddCardModal: undefined;
};

export type DrawerNavList = {
  Home: undefined;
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

/**
 * Drawer Nav Types
 */

export type HomeProps = CompositeScreenProps<
  DrawerScreenProps<DrawerNavList, 'Home', 'Drawer'>,
  StackScreenProps<RootStackList>
>;
