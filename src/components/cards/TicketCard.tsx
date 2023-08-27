import {Pressable, Text, View} from 'react-native';
import {
  IEventDate,
  IPurchaseTicket,
  ITicket,
  TicketKind,
} from '../../interfaces';
import {STYLES} from '../../Styles';
import {TouchText} from '../TouchText';
import {NumberToDollar, toShortString} from '../../utils';
import {
  Dims,
  useDims,
  useInit,
  useIsOverflow,
  useLog,
  useSelect,
  useTimeout,
} from '../../hooks';
import {useCallback, useEffect, useReducer, useRef, useState} from 'react';

type TicketCardProps = {
  ticket: ITicket;
  onPress?: () => void;
  dates: IEventDate[];
  logs?: boolean;
};

export const TicketCard = ({
  ticket,
  onPress,
  dates: allDates,
  logs,
}: TicketCardProps) => {
  const Log = useLog(logs);

  const isEventTicket = ticket.ticketKind === TicketKind.Purchasable;
  const {dims: containerDims, onLayout: containerLayout} = useDims();
  const {dims: singleDateDims, onLayout: singleDateLayout} = useDims();

  const [maxItems, setMaxItems] = useState(0);

  const [
    allTicketDates,
    dates,
    _selectDate,
    clearDates,
    _allChange,
    _selectChange,
    setSelectedDates,
  ] = useSelect<IEventDate>({
    from: allDates.filter(date => ticket.eventDates.includes(date.dateId)),
  });
  const firstDate = allTicketDates.length > 0 ? allTicketDates[0] : undefined;

  useInit(() => {
    Log(`${ticket.title} - ${ticket.eventDates.length} Dates`, false);
  });

  useEffect(() => {
    if (containerDims.width === 0) return;
    if (singleDateDims.width === 0) return;

    calculateMaxDates();
  }, [containerDims.width, singleDateDims.width]);

  useEffect(() => {
    onMaxItemChange();
  }, [maxItems]);

  const onMaxItemChange = () => {
    clearDates();
    let newDates = allTicketDates.filter((date, index) => index < maxItems);
    Log(`Setting First ${newDates.length} Dates`);
    setSelectedDates(newDates);
  };

  const calculateMaxDates = () => {
    let {width: contWidth, height: contHeight} = containerDims;
    let {width: singleWidth, height: singleHeight} = singleDateDims;

    // account for margins
    singleWidth += 10;
    singleHeight += 10;

    // Calculate max allowed in container
    let maxItemsInRow = Math.floor(contWidth / singleWidth);
    let maxRowsAllowed = contHeight / singleHeight;

    // Only round up if within .25 from ceiling
    if (Math.ceil(maxRowsAllowed) - maxRowsAllowed > 0.25)
      maxRowsAllowed = Math.floor(maxRowsAllowed);
    else maxRowsAllowed = Math.ceil(maxRowsAllowed);

    let maxDates = Math.round(maxItemsInRow * maxRowsAllowed);

    // remove one if last dates is on end
    if (maxDates % maxItemsInRow === 0 && maxDates < allTicketDates.length)
      maxDates -= 1;

    if (maxDates > ticket.eventDates.length)
      maxDates = ticket.eventDates.length;

    Log(`Final Max Dates: ${maxDates}`, false);

    setMaxItems(maxDates);
  };

  return (
    <Pressable
      onPress={onPress}
      style={pressed => [
        STYLES.border,
        STYLES.bgWhite,
        STYLES.width100,
        STYLES.pv10,
        STYLES.ph10,
        STYLES.rad10,
        STYLES.mv5,
        {
          height: 100,
          // overflow: 'hidden',
        },
      ]}>
      <View style={[STYLES.flexRow, {flex: 1}]}>
        <View style={[{flex: 1}]}>
          <View>
            <TouchText
              styles={{
                text: [STYLES.fs2, STYLES.colorPrimary, STYLES.bold],
              }}
              text={ticket.title}
            />
          </View>

          <View
            onLayout={containerLayout}
            style={[
              STYLES.flexRow,
              STYLES.flexWrap,

              {
                flex: 1,
              },
            ]}>
            {firstDate ? (
              <Text
                onLayout={singleDateLayout}
                key={firstDate.dateId}
                style={[
                  STYLES.colorSecondaryOpaque,
                  STYLES.mh5,
                  STYLES.mv5,
                  STYLES.fs1,
                  STYLES.absolute,
                  STYLES.hidden,
                ]}>
                {toShortString(new Date(firstDate.dateTime))}
              </Text>
            ) : null}
            {dates.map((date, index) => {
              return (
                <Text
                  key={date.dateId}
                  style={[
                    STYLES.colorSecondaryOpaque,
                    STYLES.mh5,
                    STYLES.mv5,
                    STYLES.fs1,
                  ]}>
                  {toShortString(new Date(date.dateTime))}
                </Text>
              );
            })}
            {dates.length < allTicketDates.length ? (
              <Text
                style={[
                  STYLES.colorSecondaryOpaque,
                  STYLES.mh5,
                  STYLES.mv5,
                  STYLES.fs1,
                ]}>
                + More
              </Text>
            ) : null}
          </View>
        </View>
        <View style={[STYLES.flexCol, STYLES.center, STYLES.flexJsb]}>
          <Text style={[STYLES.fs2, STYLES.bold, STYLES.colorSecondary]}>
            {NumberToDollar(ticket.price)}
          </Text>
          {isEventTicket ? (
            <Text style={[STYLES.fs2, STYLES.bold, STYLES.colorSecondary]}>
              x{(ticket as IPurchaseTicket).quantity}
            </Text>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
};
