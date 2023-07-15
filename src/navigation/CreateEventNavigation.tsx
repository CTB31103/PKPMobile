import {createDrawerNavigator} from '@react-navigation/drawer';
import {CreateInfoPage} from '../pages';
import {CreateEventDrawerList} from './types';
import {CreateEventDrawer} from '../components';

const Drawer = createDrawerNavigator<CreateEventDrawerList>();
const {Navigator, Screen} = Drawer;

export const CreateEventNavigation = () => {
  return (
    <Navigator
      id="CreateDrawer"
      initialRouteName="CreateInfo"
      drawerContent={props => <CreateEventDrawer {...props} />}
      screenOptions={{
        headerShown: false,
        unmountOnBlur: true,
      }}>
      <Screen name="CreateInfo" component={CreateInfoPage} />
    </Navigator>
  );
};
