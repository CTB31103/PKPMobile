import {ScrollView, Text, View} from 'react-native';
import {CreateTicketsProps} from '../navigation';
import {STYLES} from '../Styles';
import {useCreateEventTickets, useGetDraft, useSetHeader} from '../hooks';
import {useEvent} from '../providers';
import {useDrawerStatus} from '@react-navigation/drawer';
import {SellingType} from '../interfaces';
import {
  OptionInput,
  Statistic,
  TicketCard,
  TitleHeader,
  VenueList,
} from '../components';

export const CreateEventTicketsPage = ({
  route,
  navigation,
}: CreateTicketsProps) => {
  const {event} = useEvent();
  const draftId = route.params?.draftId ?? event?.draftId;
  const drawerStatus = useDrawerStatus();
  const isOpen = drawerStatus === 'open';
  useGetDraft(draftId, false);
  useSetHeader(
    {
      title: 'Create Event',
      subTitle: 'Event Tickets',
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
    0,
  );

  const {
    allSellingTypes,
    sellingType,
    sellingSuccess,
    sellingLoad,
    selectSellingType,

    eventTicketLocations,
    locationLoading,
    locationSuccess,
    submitEventLocation,

    tickets,
    allDates,
  } = useCreateEventTickets();

  const sellingTypeToTitle = (type: SellingType) => {
    if (type === SellingType.Seperate) return 'Sell tickets offline';
    if (type === SellingType.Inapp) return 'Sell tickets online';
    if (type === SellingType.Both) return 'Both';
    return 'Free';
  };

  const goToCreateTicket = () => {
    navigation.navigate(`CreateTicket`, draftId ? {draftId} : undefined);
  };

  const goToUserVenues = () => {
    navigation.navigate(`UserVenues`, {
      fromTickets: true,
      dates: [],
    });
  };

  return (
    <View style={[STYLES.page]}>
      <ScrollView style={[STYLES.ph30, STYLES.pv15]}>
        <View style={[STYLES.center]}>
          <View style={[STYLES.center]}>
            <Text
              style={[
                STYLES.fs2,
                STYLES.textCenter,
                STYLES.bold,
                STYLES.colorSecondary,
                {marginBottom: 10},
              ]}>
              Add Tickets
            </Text>
            <Text
              style={[
                STYLES.fs1,
                STYLES.textCenter,
                STYLES.colorSecondary,
                {marginBottom: 10},
              ]}>
              Show your customers how they can get access to your event. You can
              list <Text style={[STYLES.bold]}>venues</Text> where tickets can
              be purchased, or <Text style={[STYLES.bold]}>sell tickets</Text>{' '}
              through <Text style={[STYLES.bold]}>Pakapala or both</Text>.
            </Text>
          </View>
        </View>

        <View>
          <OptionInput
            placeHolder="Event Selling Type"
            value={sellingType ? sellingType : ''}
            setValue={val => selectSellingType(val as SellingType)}
            options={allSellingTypes.map(type => ({
              key: type,
              value: type,
              text: sellingTypeToTitle(type),
            }))}
          />
          <Statistic
            title="Create Ticket"
            icon={pressed => ({
              name: 'right',
              color: pressed ? 'primary' : 'secondary',
            })}
            onPress={goToCreateTicket}
          />
          <Statistic
            title="Select Alt. Location"
            icon={pressed => ({
              name: 'right',
              color: pressed ? 'primary' : 'secondary',
            })}
            onPress={goToUserVenues}
          />
        </View>

        <View>
          <TitleHeader
            center
            styles={{root: {marginBottom: 0}}}
            title={`Created Tickets`}
          />
          {tickets.map((ticket, index) => {
            return (
              <TicketCard
                key={ticket.ticketId}
                dates={allDates}
                // logs={index === tickets.length - 2}
                ticket={ticket}
              />
            );
          })}
        </View>

        <VenueList
          title="Alt. Purchase Locations"
          onVenuePress={venue => {}}
          venues={eventTicketLocations}
        />
      </ScrollView>
    </View>
  );
};
