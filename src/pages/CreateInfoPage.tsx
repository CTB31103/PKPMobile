import {View} from 'react-native';
import {COLORS, STYLES, ScreenHeight} from '../Styles';
import {CreateInfoProps} from '../navigation';
import {useDrawerStatus} from '@react-navigation/drawer';
import {useSetHeader} from '../hooks';
import {
  BorderButton,
  CreateEventDatesForm,
  CreateEventInfoForm,
} from '../components';
import {useGetDraft} from '../shared/hooks/useGetDraft';
import {useEvent} from '../providers';
import {ScrollView} from 'react-native-gesture-handler';

export const CreateInfoPage = ({navigation, route}: CreateInfoProps) => {
  const draftId = route.params?.draftId;
  const {event} = useEvent();
  const drawerStatus = useDrawerStatus();
  const isOpen = drawerStatus === 'open';
  useGetDraft(draftId);
  useSetHeader(
    {
      title: 'Create Event',
      subTitle: 'Basic Info',
      icon1: {
        name: isOpen ? 'close' : 'menue',
        hidden: false,
        onPress: () => {
          navigation.toggleDrawer();
        },
      },

      icon4: {
        hidden: true,
      },
    },
    [isOpen],
  );

  const canContinue =
    event &&
    event.dates.length > 0 &&
    event.title.length > 0 &&
    event.desc.length > 0
      ? true
      : false;

  const toCreateImagePage = () =>
    navigation.navigate(
      'CreateImages',
      draftId
        ? {
            draftId,
          }
        : undefined,
    );

  return (
    <View style={[STYLES.page, STYLES.flexCol]}>
      <View style={[{flex: 1}]}>
        <ScrollView style={[STYLES.ph30]}>
          <CreateEventInfoForm />
          {event?.draftId ? <CreateEventDatesForm /> : null}
          <View style={{height: ScreenHeight / 8}} />
        </ScrollView>
      </View>

      {canContinue ? (
        <View style={[STYLES.center, STYLES.ph30, STYLES.width100]}>
          <BorderButton
            colors={{
              active: {
                border: COLORS.white,
                text: COLORS.white,
              },
              inactive: {
                border: COLORS.secondary,
                text: COLORS.secondary,
              },
            }}
            text="Next"
            onPress={toCreateImagePage}
          />
        </View>
      ) : null}
    </View>
  );
};
