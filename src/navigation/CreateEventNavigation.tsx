import {createDrawerNavigator} from '@react-navigation/drawer';
import {
  CreateEventServicePage,
  CreateEventTeamMembersPage,
  CreateEventVenuePage,
  CreateImagesPage,
  CreateInfoPage,
  CreateEventTicketsPage,
  CreateEventTicketPage,
} from '../pages';
import {CreateEventDrawerList, CreateEventStackList} from './types';
import {CreateEventDrawer} from '../components';
import {createStackNavigator} from '@react-navigation/stack';

const Stack = createStackNavigator<CreateEventStackList>();
const Drawer = createDrawerNavigator<CreateEventDrawerList>();
const {Navigator: DNavigator, Screen: DScreen} = Drawer;
const {Navigator: SNavigator, Screen: SScreen} = Stack;

const CreateEventStackNavigation = () => {
  return (
    <SNavigator
      initialRouteName="CreateInfo"
      screenOptions={{
        headerShown: false,
        presentation: 'card',
        gestureEnabled: true,
      }}>
      <SScreen name="CreateInfo" component={CreateInfoPage} />
      <SScreen name="CreateImages" component={CreateImagesPage} />
      <SScreen name="CreateVenues" component={CreateEventVenuePage} />
      <SScreen name="CreateServices" component={CreateEventServicePage} />
      <SScreen
        name="CreateTeamMembers"
        component={CreateEventTeamMembersPage}
      />
      <SScreen name="CreateTickets" component={CreateEventTicketsPage} />
      <SScreen name="CreateTicket" component={CreateEventTicketPage} />
    </SNavigator>
  );
};

export const CreateEventNavigation = () => {
  return (
    <DNavigator
      id="CreateDrawer"
      initialRouteName="Stack"
      drawerContent={props => <CreateEventDrawer {...props} />}
      screenOptions={{
        headerShown: false,
        unmountOnBlur: true,
        swipeEnabled: false,
      }}>
      <DScreen name="Stack" component={CreateEventStackNavigation} />
    </DNavigator>
  );
};
