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
  Drawer: NavigatorScreenParams<DrawerNavList>;
};

export type DrawerNavList = {
  Home: undefined;
  AccountInfo: undefined;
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

/**
 * Drawer Nav Types
 */

export type HomeProps = CompositeScreenProps<
  DrawerScreenProps<DrawerNavList, 'Home', 'Drawer'>,
  StackScreenProps<RootStackList>
>;

export type AccountInfoProps = CompositeScreenProps<
  DrawerScreenProps<DrawerNavList, 'AccountInfo', 'Drawer'>,
  StackScreenProps<RootStackList>
>;
