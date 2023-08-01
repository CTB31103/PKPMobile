import {Pressable, Text, View} from 'react-native';
import {IEventDate} from '../../interfaces';
import {colorFormatter, toShortString, toTimeString} from '../../utils';
import {STYLES, ScreenWidth} from '../../Styles';
import {useState} from 'react';
import {useOpen} from '../../hooks';

type DateCardProps = {
  date: IEventDate;
  onClick?: () => void;
  active?: boolean;
  disabled?: boolean;
};

export const DateCard = ({date, onClick, active, disabled}: DateCardProps) => {
  const [startDate, _setStartDate] = useState(new Date(date.dateTime));
  const [endDate, _setEndDate] = useState(new Date(date.endDateTime));

  const color = (open?: boolean) =>
    disabled ? 'secondary-opaque' : open || active ? 'primary' : 'secondary';

  const width = ScreenWidth / 2 - 35;
  // const width = '45%';

  return (
    <Pressable
      onPress={disabled ? undefined : onClick}
      style={({pressed}) => [
        STYLES.center,
        STYLES.border,
        STYLES.bgWhite,
        STYLES.mv15,
        STYLES.pv5,
        STYLES.rad30,
        pressed && !disabled ? STYLES.shadow1 : undefined,
        {width, borderColor: colorFormatter(color(pressed))},
      ]}>
      {({pressed}) => (
        <>
          <Text
            style={[
              STYLES.fs2,
              STYLES.bold,
              {color: colorFormatter(color(pressed))},
            ]}>
            {toShortString(startDate)}
          </Text>

          <View
            style={[
              STYLES.flexRow,
              STYLES.center,
              {justifyContent: 'space-between'},
            ]}>
            <Text style={[STYLES.fs1, {color: colorFormatter(color(pressed))}]}>
              {toTimeString(startDate)} - {toTimeString(endDate)}
            </Text>
          </View>
        </>
      )}
    </Pressable>
  );
};
