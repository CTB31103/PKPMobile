import {createDrawerNavigator} from '@react-navigation/drawer';
import {AccountInfoPage, HomePage} from '../pages';
import {DrawerNavList} from './types';
import {SideDrawer} from '../components';

const Drawer = createDrawerNavigator<DrawerNavList>();
const {Navigator, Screen} = Drawer;

export const DrawerNav = () => {
  return (
    <Navigator
      id="Drawer"
      initialRouteName="Home"
      drawerContent={props => <SideDrawer {...props} />}
      screenOptions={{
        headerShown: false,
        unmountOnBlur: true,
      }}>
      <Screen name="Home" component={HomePage} />
      <Screen name="AccountInfo" component={AccountInfoPage} />
    </Navigator>
  );
};
