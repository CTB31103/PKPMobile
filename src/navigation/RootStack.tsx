import {View, Text} from 'react-native';
import React, {useEffect} from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {RootStackList} from './types';
import {
  LoginPage,
  SignUpPage,
  HomePage,
  StripeSignUpPage,
  AccountInfoPage,
  PaymentInfoPage,
} from '../pages';
import {DrawerNav} from './DrawerNav';
import Toast from 'react-native-toast-message';
import {useAutoLogin, useToast} from '../hooks';
import {useUser} from '../providers';
import {
  AccountInfoModal,
  AddBankModal,
  AddCardModal,
  Header,
} from '../components';

const {Navigator, Screen, Group} = createStackNavigator<RootStackList>();

const RootStack = () => {
  const {config} = useToast();
  useAutoLogin();

  return (
    <>
      <Navigator
        id="RootStack"
        initialRouteName={'Drawer'}
        screenOptions={{
          // headerShown: false,
          header: props => <Header />,
          presentation: 'card',
        }}>
        <Group>
          <Screen name="SignUp" component={SignUpPage} />
          <Screen name="Login" component={LoginPage} />
          <Screen name="StripeSignUp" component={StripeSignUpPage} />
          <Screen name="Drawer" component={DrawerNav} />
          <Screen name="AccountInfo" component={AccountInfoPage} />
          <Screen name="PaymentInfo" component={PaymentInfoPage} />
        </Group>
        <Group
          screenOptions={{
            presentation: 'transparentModal',
            headerShown: false,
          }}>
          <Screen name="AccountInfoModal" component={AccountInfoModal} />
          <Screen
            options={{headerShown: true}}
            name={'AddBankModal'}
            component={AddBankModal}
          />
          <Screen
            options={{headerShown: true}}
            name="AddCardModal"
            component={AddCardModal}
          />
        </Group>
      </Navigator>
      <Toast topOffset={5} visibilityTime={1500} config={config} />
    </>
  );
};

export default RootStack;
