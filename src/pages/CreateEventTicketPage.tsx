import {Text, View} from 'react-native';
import {CreateTicketProps} from '../navigation';
import {STYLES} from '../Styles';
import {useEvent} from '../providers';
import {useDrawerStatus} from '@react-navigation/drawer';
import {
  useCreateEventTicket,
  useErrorMessage,
  useGetDraft,
  useSetHeader,
  useSuccess,
} from '../hooks';
import {ScrollView} from 'react-native-gesture-handler';
import {
  BorderButton,
  CheckBox,
  DateCard,
  Header,
  NumberInput,
  OptionInput,
  TextInp,
  TitleHeader,
} from '../components';
import {TicketType} from '../interfaces';
import {capitalizeWords} from '../utils';
import {useSaveToast} from '../hooks/useSaveToast';

export const CreateEventTicketPage = ({
  route,
  navigation,
}: CreateTicketProps) => {
  const {event} = useEvent();
  const draftId = route.params?.draftId ?? event?.draftId;
  const drawerStatus = useDrawerStatus();
  const isOpen = drawerStatus === 'open';
  useGetDraft(draftId, false);
  useSetHeader(
    {
      title: 'Create Ticket',
      icon1: {
        name: 'left',
        hidden: false,
        onPress: () => navigation.goBack(),
      },
      icon4: {
        hidden: true,
      },
    },
    [isOpen],
    0,
  );

  const saveMsg = useSaveToast();

  const {
    title,
    setTitle,
    allTicketTypes,
    type,
    setType,
    desc,
    setDesc,
    instructions,
    setInstructions,
    quantity,
    setQuantity,
    price,
    setPrice,
    isPrivate,
    setIsPrivate,

    allDates,
    selectedDateIds,
    selectDate,
    grouped,
    setGrouped,

    error,
    generateError,

    submit,
    loading,
    success,
  } = useCreateEventTicket();

  useSuccess(success, () => {
    if (!success) return;

    saveMsg(`Event Saved`);

    navigation.goBack();
  });

  useErrorMessage({error, generateMessage: generateError});

  return (
    <View style={[STYLES.page]}>
      <ScrollView style={[STYLES.ph30, STYLES.pv15]}>
        <View style={[STYLES.center, STYLES.mb15, STYLES.mt10]}>
          <View style={[STYLES.center]}>
            <Text
              style={[STYLES.fs1, STYLES.textCenter, STYLES.colorSecondary]}>
              Create Tickets to sell to customers on Pakapala.
            </Text>
          </View>
        </View>

        <View>
          <TextInp placeHolder="Ticket Title" text={title} setText={setTitle} />
          <OptionInput
            placeHolder="Ticket Type"
            options={allTicketTypes.map(type => ({
              key: type,
              value: type,
              text: capitalizeWords(type),
            }))}
            value={type}
            setValue={val => setType(val as TicketType)}
          />
          <NumberInput
            placeHolder="Ticket Quantity"
            number={quantity}
            setNumber={setQuantity}
          />
          <NumberInput
            placeHolder="Ticket Price"
            number={price}
            setNumber={setPrice}
          />
          <TextInp
            large
            placeHolder="Ticket Desc"
            text={desc}
            setText={setDesc}
          />
          <TextInp
            large
            placeHolder="Ticket Instructions"
            text={instructions}
            setText={setInstructions}
          />
          <View style={[STYLES.pt10]} />
          <CheckBox
            placeHolder="Private Ticket"
            value={isPrivate}
            onPress={() => setIsPrivate(prev => !prev)}
          />
          {isPrivate ? (
            <View style={[STYLES.mv10]}>
              <Text
                style={[
                  STYLES.fs2,
                  STYLES.bold,
                  STYLES.textCenter,
                  STYLES.colorSecondary,
                ]}>
                Please Note
              </Text>
              <Text
                style={[STYLES.fs1, STYLES.textCenter, STYLES.colorSecondary]}>
                Customers will not be able to purchase this ticket until you
                have verified that they are allowed to purchase through
                Pakapala.
              </Text>
            </View>
          ) : null}
        </View>

        <TitleHeader center title={`Choose Ticket Dates`} />

        <View style={[STYLES.flexRow, STYLES.flexJsb, STYLES.flexWrap]}>
          {allDates.map(date => {
            return (
              <DateCard
                key={date.dateId}
                date={date}
                active={selectedDateIds.includes(date.dateId)}
                onClick={() => selectDate(date.dateId)}
              />
            );
          })}
        </View>

        <View>
          <CheckBox
            placeHolder="Create Multi-Day Ticket"
            value={grouped}
            onPress={() => setGrouped(true)}
          />
          <CheckBox
            placeHolder="Create Ticket For Each Day"
            value={!grouped}
            onPress={() => setGrouped(false)}
          />
        </View>
      </ScrollView>

      <View style={[STYLES.center, STYLES.ph30]}>
        <BorderButton
          disabled={loading}
          loading={loading}
          text="Create Ticket"
          onPress={submit}
        />
      </View>
    </View>
  );
};
