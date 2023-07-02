import {ScrollView, Text, View} from 'react-native';

import {AccountInfoProps} from '../navigation';
import {STYLES} from '../Styles';
import {AccountInfoForm} from '../components';

export const AccountInfoPage = ({navigation}: AccountInfoProps) => {
  return (
    <ScrollView style={[STYLES.page, STYLES.ph30, STYLES.bgLight]}>
      <AccountInfoForm navigation={navigation} />
    </ScrollView>
  );
};
