import {ScrollView, Text, View} from 'react-native';
import {useSetHeader} from '../hooks';
import {AccountInfoProps} from '../navigation';
import {STYLES} from '../Styles';
import {AccountInfoForm} from '../components';

export const AccountInfoPage = ({navigation}: AccountInfoProps) => {
  // useSetHeader({
  //   title: 'Account Info',
  // icon1: {
  //   name: 'left',
  //   hidden: false,
  //   onPress: () => {
  //     navigation.jumpTo('Home');
  //   },
  // },
  // });
  return (
    <ScrollView style={[STYLES.page, STYLES.ph30, STYLES.bgLight]}>
      <AccountInfoForm navigation={navigation} />
    </ScrollView>
  );
};
