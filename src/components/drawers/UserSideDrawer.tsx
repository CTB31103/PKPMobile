import {DrawerContentComponentProps} from '@react-navigation/drawer';
import {View} from 'react-native';
import {UserPhoto} from '../UserPhoto';
import {STYLES} from '../../Styles';
import {BorderButton} from '../buttons';
import {useUserStorage} from '../../hooks';
import {useUser} from '../../providers';
import {SideDrawerOption} from './SideDrawerOption';

export const UserSideDrawer = ({
  descriptors,
  navigation,
}: DrawerContentComponentProps) => {
  const {removeUserId} = useUserStorage();
  const {user, setUser} = useUser();

  const toAccountInfo = () => {
    navigation.navigate('AccountInfo');
    navigation.closeDrawer();
  };

  const toPaymentInfo = () => {
    navigation.navigate('PaymentInfo');
    navigation.closeDrawer();
  };

  const logout = () => {
    (async () => {
      await removeUserId();
      setUser(null);
    })();
  };

  const toLogin = () => {
    navigation.navigate('Login');
    navigation.closeDrawer();
  };

  const toSignUp = () => {
    navigation.navigate('SignUp');
    navigation.closeDrawer();
  };

  const toScheduledEvents = () => {
    navigation.navigate('ScheduledEvents');
    navigation.closeDrawer();
  };

  return (
    <View
      style={[
        STYLES.height100,
        STYLES.flexCol,
        STYLES.center,
        STYLES.pv10,

        {justifyContent: 'space-between'},
      ]}>
      <View
        style={[STYLES.width100, STYLES.ph15, STYLES.flexCol, STYLES.center]}>
        {user ? (
          <>
            <UserPhoto size={2} />
            <SideDrawerOption text="Account Info" onPress={toAccountInfo} />
            <SideDrawerOption text="Payment Info" onPress={toPaymentInfo} />
            <SideDrawerOption
              text="Scheduled Events"
              onPress={toScheduledEvents}
            />
          </>
        ) : null}
      </View>
      <View
        style={[STYLES.width100, STYLES.ph15, STYLES.flexCol, STYLES.center]}>
        {user ? (
          <>
            <BorderButton
              text="Logout"
              onPress={logout}
              colors={{
                active: {
                  border: 'teritiary',
                  background: 'white',
                  text: 'teritiary',
                },
              }}
            />
          </>
        ) : (
          <>
            <BorderButton
              text="Login"
              onPress={toLogin}
              colors={{
                active: {
                  border: 'primary',
                  background: 'white',
                  text: 'primary',
                },
              }}
            />
            <BorderButton
              text="Sign Up"
              onPress={toSignUp}
              colors={{
                active: {
                  border: 'primary',
                  background: 'white',
                  text: 'primary',
                },
              }}
            />
          </>
        )}
      </View>
    </View>
  );
};
