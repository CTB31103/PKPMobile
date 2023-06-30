import {Text, View} from 'react-native';
import {STYLES} from '../Styles';
import {Separator} from './Separator';
import {ReactNode} from 'react';

type TitleHeaderProps = {
  title: string;
  rightChildren?: ReactNode;
  center?: boolean;
};

export const TitleHeader = ({
  title,
  center,
  rightChildren,
}: TitleHeaderProps) => {
  return (
    <View style={[STYLES.flexCol, STYLES.mv20]}>
      <View
        style={[
          STYLES.flexRow,
          center ? STYLES.center : null,
          {justifyContent: center ? 'center' : 'space-between'},
        ]}>
        <Text style={[STYLES.fs3, STYLES.bold, STYLES.colorSecondary]}>
          {title}
        </Text>
        {rightChildren}
      </View>
      <Separator />
    </View>
  );
};
