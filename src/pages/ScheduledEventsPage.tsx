import {Pressable, Text, View} from 'react-native';
import {STYLES} from '../Styles';
import {useMustBeUserKind, useSetHeader} from '../hooks';
import {ScheduledEventsProps} from '../navigation';
import {UserKind} from '../interfaces';
import {Statistic} from '../components';
import {TitleHeader} from '../components/separators';

export const ScheduledEventsPage = ({navigation}: ScheduledEventsProps) => {
  const toCreateEvent = (draftId?: string) => {
    navigation.navigate('CreateEvent', {
      screen: 'Stack',
      params: {
        screen: 'CreateInfo',
        params: draftId
          ? {
              draftId,
            }
          : undefined,
      },
    });
  };
  useSetHeader(
    {
      title: 'Scheduled Events',
      icon1: {
        name: 'left',
        hidden: false,
        onPress: navigation.goBack,
      },
      icon2: {
        hidden: true,
      },
      icon3: {
        hidden: true,
      },
      icon4: {
        name: 'create',
        hidden: false,
        inactiveColor: 'secondary',
        onPress: toCreateEvent,
      },
    },
    [],
  );

  const {member} = useMustBeUserKind({
    kind: UserKind.Member,
    errCb: navigation.goBack,
  });

  const drafts = member.drafts;

  return (
    <View style={[STYLES.page, STYLES.ph30, STYLES.pv15]}>
      <Statistic onPress={() => {}} title="Profits Available" />
      <Statistic title="Profits Collected" />
      <Statistic title="Tickets Sold" />
      <Statistic title="Tickets Selling" />
      <TitleHeader title="Posted Events" center />
      <TitleHeader title="Drafted Events" center />
      {drafts.map(val => {
        return (
          <Pressable
            onPress={() => toCreateEvent(val)}
            key={val}
            style={[STYLES.width100, STYLES.mv15, STYLES.center]}>
            <Text style={[STYLES.fs2, STYLES.colorSecondary]}>{val}</Text>
          </Pressable>
        );
      })}
    </View>
  );
};
