import {Text, View} from 'react-native';
import {STYLES} from '../../Styles';

export const Default = () => {
  return (
    <View style={[STYLES.center, {marginBottom: 10}]}>
      <View style={[STYLES.rad15, STYLES.bgPrimary, STYLES.ph15, STYLES.pv5]}>
        <Text style={[STYLES.fs1, STYLES.colorWhite]}>Default</Text>
      </View>
    </View>
  );
};
