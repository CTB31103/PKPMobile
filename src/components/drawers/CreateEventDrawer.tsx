import {View} from 'react-native';
import {STYLES} from '../../Styles';
import {BorderButton} from '../buttons';
import {DrawerContentComponentProps} from '@react-navigation/drawer';
import {SideDrawerOption} from './SideDrawerOption';
import {useEffect} from 'react';
import {useEvent} from '../../providers';

export const CreateEventDrawer = ({
  descriptors,
  state,
  navigation,
}: DrawerContentComponentProps) => {
  // const { params } = useRoute()
  const {setEvent} = useEvent();

  const route = state.routes[state.index].name;

  const isCreateInfo = route === 'CreateInfo';
  const isCreateImages = route === 'CreateImages';

  useEffect(() => {
    // console.log(route);
  }, []);

  const toScheduledEvents = () => {
    setEvent(undefined);
    navigation.navigate('ScheduledEvents');
  };
  const toCreateInfo = () => navigation.navigate('CreateInfo');
  const toCreateImages = () => navigation.navigate('CreateImages');

  return (
    <View
      style={[
        STYLES.height100,
        STYLES.flexCol,
        STYLES.center,
        STYLES.pv10,
        {justifyContent: 'space-between', paddingTop: 0},
      ]}>
      <View
        style={[STYLES.width100, STYLES.ph15, STYLES.flexCol, STYLES.center]}>
        <SideDrawerOption
          active={isCreateInfo}
          onPress={isCreateInfo ? navigation.closeDrawer : toCreateInfo}
          text="Event Info"
        />
        <SideDrawerOption
          active={isCreateImages}
          onPress={isCreateImages ? navigation.closeDrawer : toCreateImages}
          text="Event Images"
        />
      </View>
      <View
        style={[STYLES.width100, STYLES.ph15, STYLES.flexCol, STYLES.center]}>
        <BorderButton text="Leave Event" onPress={toScheduledEvents} />
      </View>
    </View>
  );
};
