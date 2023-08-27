import {createStackNavigator} from '@react-navigation/stack';
import {RootStackList} from './types';
import {
  LoginPage,
  SignUpPage,
  StripeSignUpPage,
  AccountInfoPage,
  PaymentInfoPage,
  ScheduledEventsPage,
  UserVenuesPage,
  CreateVenuePage,
  CreateServicePage,
  UserServicesPage,
  CreateTeamMemberPage,
  CreatedUsersPage,
} from '../pages';
import {DrawerNav} from './DrawerNav';
import Toast from 'react-native-toast-message';
import {useAutoLogin, useToast} from '../hooks';
import {
  AccountInfoModal,
  AddBankModal,
  AddCardModal,
  CreateEventServicesModal,
  CreateEventTeamMembersModal,
  CreateEventVenuesModal,
  CreateTicketLocationModal,
  Header,
} from '../components';
import {CreateEventNavigation} from './CreateEventNavigation';

const {Navigator, Screen, Group} = createStackNavigator<RootStackList>();

const RootStack = () => {
  const {config} = useToast();
  useAutoLogin();

  return (
    <>
      <Navigator
        id="RootStack"
        initialRouteName={'UserDrawer'}
        screenOptions={{
          // headerShown: false,
          header: props => <Header />,
          presentation: 'card',
        }}>
        <Group>
          <Screen name="SignUp" component={SignUpPage} />
          <Screen name="Login" component={LoginPage} />
          <Screen name="StripeSignUp" component={StripeSignUpPage} />
          <Screen name="UserDrawer" component={DrawerNav} />
          <Screen name="CreateEvent" component={CreateEventNavigation} />
          <Screen name="AccountInfo" component={AccountInfoPage} />
          <Screen name="PaymentInfo" component={PaymentInfoPage} />
          <Screen name="UserVenues" component={UserVenuesPage} />
          <Screen name="CreateVenue" component={CreateVenuePage} />
          <Screen name="UserServices" component={UserServicesPage} />
          <Screen name="CreateService" component={CreateServicePage} />
          <Screen name="CreatedUsers" component={CreatedUsersPage} />
          <Screen name="CreateTeamMember" component={CreateTeamMemberPage} />
          <Screen name="ScheduledEvents" component={ScheduledEventsPage} />
        </Group>
        <Group
          screenOptions={{
            presentation: 'transparentModal',
            headerShown: false,
          }}>
          <Screen name="AccountInfoModal" component={AccountInfoModal} />
          <Screen
            name="CreateEventVenuesModal"
            component={CreateEventVenuesModal}
          />
          <Screen
            name="CreateEventServicesModal"
            component={CreateEventServicesModal}
          />
          <Screen
            name="CreateEventTeamMembersModal"
            component={CreateEventTeamMembersModal}
          />
          <Screen
            name="CreateTicketLocationModal"
            component={CreateTicketLocationModal}
          />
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
