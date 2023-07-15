import {createDrawerNavigator} from '@react-navigation/drawer';
import {HomePage} from '../pages';
import {UserDrawerNavList} from './types';
import {UserSideDrawer} from '../components';

const Drawer = createDrawerNavigator<UserDrawerNavList>();
const {Navigator, Screen} = Drawer;

export const DrawerNav = () => {
  return (
    <Navigator
      id="Drawer"
      initialRouteName="Home"
      drawerContent={props => <UserSideDrawer {...props} />}
      screenOptions={{
        headerShown: false,
        unmountOnBlur: true,
      }}>
      <Screen name="Home" component={HomePage} />
    </Navigator>
  );
};
