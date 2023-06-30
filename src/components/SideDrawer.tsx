import {DrawerContentComponentProps} from '@react-navigation/drawer';
import {useEffect} from 'react';
import {Pressable, Text, View} from 'react-native';
import {stringify} from '../utils';
import {UserPhoto} from './UserPhoto';
import {COLORS, STYLES} from '../Styles';
import {MyIcon} from './Icons';
import {BorderButton} from './buttons';
import {useUserStorage} from '../hooks';
import {useUser} from '../providers';

export const SideDrawer = ({
  descriptors,
  navigation,
}: DrawerContentComponentProps) => {
  const {removeUserId} = useUserStorage();
  const {user, setUser} = useUser();

  const toAccountInfo = () => {
    navigation.jumpTo('AccountInfo');
  };

  const logout = () => {
    (async () => {
      await removeUserId();
      setUser(null);
    })();
  };

  const toLogin = () => {
    navigation.navigate('Login');
  };

  const toSignUp = () => {
    navigation.navigate('SignUp');
  };

  return (
    <View
      style={[
        STYLES.height100,
        STYLES.flexCol,
        STYLES.center,
        STYLES.pv10,
        STYLES.ph15,
        {justifyContent: 'space-between'},
      ]}>
      <View style={[STYLES.width100, STYLES.flexCol, STYLES.center]}>
        {user ? (
          <>
            <UserPhoto size={2} />
            <SideDrawerOption text="Account Info" onPress={toAccountInfo} />
          </>
        ) : null}
      </View>
      <View style={[STYLES.width100, STYLES.flexCol, STYLES.center]}>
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

type SideDrawerOptionProps = {
  text: string;
  onPress?: () => void;
};

const SideDrawerOption = ({text, onPress}: SideDrawerOptionProps) => {
  return (
    <Pressable
      style={({pressed}) => [
        STYLES.width100,
        STYLES.border,
        STYLES.mv15,
        STYLES.pv10,
        {
          borderTopWidth: 0,
          borderLeftWidth: 0,
          borderRightWidth: 0,

          borderColor: pressed ? COLORS.primary : undefined,
        },
      ]}
      onPress={onPress}
      children={({pressed}) => (
        <View
          style={[
            STYLES.width100,
            STYLES.center,
            STYLES.flexRow,
            {
              justifyContent: 'space-between',
            },
          ]}>
          <Text
            style={[
              STYLES.fs2,
              pressed ? STYLES.colorPrimary : STYLES.colorSecondary,
              STYLES.bold,
            ]}>
            {text}
          </Text>
          <View>
            <MyIcon
              name="right"
              color={pressed ? COLORS.primary : COLORS.secondary}
            />
          </View>
        </View>
      )}
    />
  );
};
