import {Text, View} from 'react-native';
import {TitleHeader} from '../separators';
import {COLORS, STYLES} from '../../Styles';
import {Loading} from '../Icons';
import {UserCard} from '../cards';
import {EventTeamMemberRole, IUser} from '../../interfaces';
import {TouchText} from '../TouchText';

type EventTeamMemberRowProps = {
  title?: string;
  loading: boolean;
  team: IUser[];
  onTeamPress: (member: IUser) => () => void;
  onAdd?: () => void;
};

export const EventTeamMemberRow = ({
  title,
  loading,
  team,
  onTeamPress,
  onAdd,
}: EventTeamMemberRowProps) => {
  return (
    <View>
      {title ? (
        <TitleHeader center styles={{root: {marginBottom: 0}}} title={title} />
      ) : null}

      <View style={[STYLES.flexRow, STYLES.flexWrap]}>
        {loading ? (
          <View style={[STYLES.width100, STYLES.center, STYLES.mv20]}>
            <Loading color={COLORS.secondary} size={STYLES.fs3.fontSize} />
          </View>
        ) : team.length === 0 && onAdd ? (
          <View style={[STYLES.width100, STYLES.center]}>
            <Text
              style={[
                STYLES.fs1,
                STYLES.colorSecondary,
                STYLES.textCenter,
                {maxWidth: '50%'},
              ]}>
              You do not have any members in this role yet.
            </Text>
            <TouchText
              onPress={onAdd}
              text="Add Team Member To Role"
              styles={{
                text: [
                  STYLES.fs2,
                  STYLES.mv10,
                  STYLES.colorPrimary,
                  STYLES.bold,
                  STYLES.textCenter,
                  {maxWidth: '50%'},
                ],
              }}
            />
          </View>
        ) : (
          team.map(member => {
            return (
              <UserCard
                key={member.userId}
                user={member}
                onPress={onTeamPress(member)}
              />
            );
          })
        )}
      </View>
    </View>
  );
};
