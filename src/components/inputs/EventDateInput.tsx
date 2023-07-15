import {View} from 'react-native';
import {DateTimeInput} from './DateTimeInput';
import {useEventDate} from '../../hooks';
import {STYLES} from '../../Styles';
import {
  addDay,
  getNumberTime,
  isEarlyMorning,
  isSameDay,
  setNumberTime,
} from '../../utils';
import {IEventDate} from '../../interfaces';

type EventDateInputProps = {
  setValue: (val: IEventDate) => void;
  value?: IEventDate;
  lastDate?: IEventDate;
};

export const EventDateInput = ({
  value,
  lastDate,
  setValue,
}: EventDateInputProps) => {
  const {startDate, setStartDate, endDate, setEndDate} = useEventDate({
    complete: setValue,

    value,
    lastDate,
  });

  const isEndSmaller = startDate.getTime() > endDate.getTime();

  const selectStart = (date: Date) => {
    setStartDate(date);
    if (date.getTime() > endDate.getTime()) {
      setEndDate(setNumberTime(date, getNumberTime(endDate)));
    }
  };

  const selectEnd = (date: Date) => {
    if (
      isEarlyMorning(date) &&
      isSameDay(date, startDate) &&
      !isEarlyMorning(startDate)
    )
      return setEndDate(addDay(date));
    setEndDate(date);
  };

  return (
    <View style={[STYLES.width100]}>
      <DateTimeInput
        placeHolder="Start Date"
        date={startDate}
        setDate={selectStart}
      />

      {isEarlyMorning(endDate) ||
      !isSameDay(startDate, endDate) ||
      isEndSmaller ? (
        <View>
          <DateTimeInput
            placeHolder="Start Time"
            isTime
            date={startDate}
            setDate={setStartDate}
          />
          <DateTimeInput
            placeHolder="End Date"
            date={endDate}
            setDate={setEndDate}
          />
          <DateTimeInput
            placeHolder="End Time"
            isTime
            date={endDate}
            setDate={selectEnd}
          />
        </View>
      ) : (
        <View
          style={[
            STYLES.flexRow,
            STYLES.center,
            {justifyContent: 'space-between'},
          ]}>
          <DateTimeInput
            placeHolder="Start Time"
            isTime
            date={startDate}
            setDate={setStartDate}
          />
          <DateTimeInput
            placeHolder="End Time"
            isTime
            date={endDate}
            setDate={selectEnd}
          />
        </View>
      )}
    </View>
  );
};
