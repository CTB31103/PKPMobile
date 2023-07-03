import {StyleProp, Text, View, ViewStyle} from 'react-native';
import {STYLES} from '../../Styles';
import {Separator} from './Separator';
import {ReactNode} from 'react';

type TitleHeaderProps = {
  title: string;
  rightChildren?: ReactNode;
  center?: boolean;
  styles?: {
    root?: StyleProp<ViewStyle>;
    text?: StyleProp<ViewStyle>;
    line?: StyleProp<ViewStyle>;
  };
};

export const TitleHeader = ({
  title,
  center,
  rightChildren,
  styles,
}: TitleHeaderProps) => {
  return (
    <View style={[STYLES.flexCol, STYLES.mv20, styles?.root]}>
      <View
        style={[
          STYLES.flexRow,
          center ? STYLES.center : null,
          {justifyContent: center ? 'center' : 'space-between'},
        ]}>
        <Text
          style={[
            STYLES.fs3,
            STYLES.bold,
            STYLES.colorSecondary,
            styles?.text,
          ]}>
          {title}
        </Text>
        {rightChildren}
      </View>
      <Separator style={styles?.line} />
    </View>
  );
};
