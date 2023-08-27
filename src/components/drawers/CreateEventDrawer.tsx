import {View} from 'react-native';
import {STYLES} from '../../Styles';
import {BorderButton} from '../buttons';
import {DrawerContentComponentProps} from '@react-navigation/drawer';
import {SideDrawerOption} from './SideDrawerOption';
import {useEffect} from 'react';
import {useEvent, useHeader} from '../../providers';

export const CreateEventDrawer = ({
  descriptors,
  state,
  navigation,
}: DrawerContentComponentProps) => {
  const {setEvent} = useEvent();
  const {subTitle} = useHeader();

  const route = state.routes[state.index].name;

  const isCreateInfo = subTitle === 'Basic Info';
  const isCreateImages = subTitle === 'Event Images';
  const isCreateVenues = subTitle === 'Event Venues';
  const isCreateServices = subTitle === 'Event Services';
  const isCreateEventTeamMembers = subTitle === 'Event Team';
  const isCreateEventTickets = subTitle === 'Event Tickets';

  useEffect(() => {
    // console.log(route);
  }, []);

  const toScheduledEvents = () => {
    setEvent(undefined);
    navigation.navigate('ScheduledEvents');
  };
  const toCreateInfo = () => navigation.navigate('CreateInfo');
  const toCreateImages = () => navigation.navigate('CreateImages');
  const toCreateEventVenues = () => navigation.navigate('CreateVenues');
  const toCreateEventServices = () => navigation.navigate('CreateServices');
  const toCreateEventTeamMembers = () =>
    navigation.navigate('CreateTeamMembers');
  const toCreateEventTickets = () => navigation.navigate('CreateTickets');

  return (
    <View
      style={[
        STYLES.height100,
        STYLES.flexCol,
        STYLES.center,
        STYLES.pv10,
        {justifyContent: 'space-between', paddingTop: 0},
      ]}>
      <View style={[STYLES.width100, STYLES.flexCol, STYLES.center]}>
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
        <SideDrawerOption
          active={isCreateVenues}
          onPress={
            isCreateVenues ? navigation.closeDrawer : toCreateEventVenues
          }
          text="Event Venues"
        />
        <SideDrawerOption
          active={isCreateServices}
          onPress={
            isCreateServices ? navigation.closeDrawer : toCreateEventServices
          }
          text="Event Services"
        />

        <SideDrawerOption
          active={isCreateEventTeamMembers}
          onPress={
            isCreateEventTeamMembers
              ? navigation.closeDrawer
              : toCreateEventTeamMembers
          }
          text="Event Team"
        />

        <SideDrawerOption
          active={isCreateEventTickets}
          onPress={
            isCreateEventTeamMembers
              ? navigation.closeDrawer
              : toCreateEventTickets
          }
          text="Event Tickets"
        />
      </View>
      <View
        style={[STYLES.width100, STYLES.ph15, STYLES.flexCol, STYLES.center]}>
        <BorderButton text="Leave Event" onPress={toScheduledEvents} />
      </View>
    </View>
  );
};
