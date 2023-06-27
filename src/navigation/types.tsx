import {StackScreenProps} from '@react-navigation/stack';

export type RootStackList = {
  SignUp?: {userId: string};
  StripeSignUp?: {userId: string};
  Login: undefined;
  Home: undefined;
};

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

export type HomeProps = StackScreenProps<RootStackList, 'Home', 'RootStack'>;

export type LoginProps = StackScreenProps<RootStackList, 'Login', 'RootStack'>;
