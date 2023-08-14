import {Pressable, Text, View} from 'react-native';
import {IMember, IUser, UserKind} from '../../interfaces';
import {STYLES, ScreenWidth} from '../../Styles';
import {colorFormatter} from '../../utils';
import {UserPhoto} from '../UserPhoto';

type UserCardProps = {
  user: IUser;
  active?: boolean;
  onPress?: () => void;
};

const width = (ScreenWidth - 80) / 2;

export const UserCard = ({user, active, onPress}: UserCardProps) => {
  const color = (pressed: boolean) =>
    colorFormatter(active ? 'primary' : pressed ? `primary` : `secondary`);

  const isMember = UserKind.Member === user.userKind;
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        STYLES.border,
        pressed ? STYLES.shadow1 : undefined,
        STYLES.rad10,
        STYLES.bgWhite,
        STYLES.center,
        STYLES.pv10,
        STYLES.ph10,
        STYLES.mh5,
        STYLES.mv5,
        {borderColor: color(pressed), width, height: width},
      ]}>
      {({pressed}) => (
        <View style={[STYLES.center]}>
          <UserPhoto color={color(pressed)} />
          <View style={[STYLES.center, STYLES.mv10]}>
            <Text
              numberOfLines={1}
              style={[
                STYLES.fs2,
                pressed || active ? STYLES.colorPrimary : STYLES.colorSecondary,
                STYLES.bold,
              ]}>
              {user.userName}
            </Text>
          </View>
          {isMember ? (
            <View style={[STYLES.center]}>
              <Text
                numberOfLines={1}
                style={[
                  STYLES.fs2,
                  pressed ? STYLES.colorPrimary : STYLES.colorSecondary,
                  STYLES.bold,
                ]}>
                {(user as IMember).events.length} Events
              </Text>
            </View>
          ) : null}
        </View>
      )}
    </Pressable>
  );
};
