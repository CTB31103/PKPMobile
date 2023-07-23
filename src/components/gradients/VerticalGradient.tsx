import {ReactNode} from 'react';
import {View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {STYLES} from '../../Styles';

type VerticalGradientProps = {
  children: ReactNode | ReactNode[];
  colors: string[];
};

export const VerticalGradient = ({children, colors}: VerticalGradientProps) => {
  return (
    <View style={[STYLES.width100, STYLES.height100, STYLES.relative]}>
      <LinearGradient
        style={[STYLES.absolute, STYLES.fill]}
        colors={colors}
        start={{
          x: 0.5,
          y: 0,
        }}
        end={{
          x: 0.5,
          y: 1,
        }}
      />
      {children}
    </View>
  );
};
