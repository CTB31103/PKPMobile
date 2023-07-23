import {ReactNode} from 'react';
import {StyleProp, View, ViewStyle} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {STYLES} from '../../Styles';

type HorizontalGradientProps = {
  children: ReactNode | ReactNode[];
  colors: string[];
  style?: StyleProp<ViewStyle>;
};

export const HorizontalGradient = ({
  children,
  colors,
  style = [],
}: HorizontalGradientProps) => {
  return (
    <View style={[STYLES.width100, STYLES.height100, STYLES.relative, style]}>
      <LinearGradient
        style={[STYLES.absolute, STYLES.fill]}
        colors={colors}
        start={{
          x: 0,
          y: 0.5,
        }}
        end={{
          x: 1,
          y: 0.5,
        }}
      />
      {children}
    </View>
  );
};
