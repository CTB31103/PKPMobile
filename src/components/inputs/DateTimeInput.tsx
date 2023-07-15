import {Pressable, Text, TextStyle, View} from 'react-native';
import {STYLES} from '../../Styles';
import {useOpen} from '../../hooks';
import DatePicker from 'react-native-date-picker';
import {useClickOutside} from 'react-native-click-outside';
import {colorFormatter, toShortString, toTimeString} from '../../utils';

type DateTimeInputProps = {
  date: Date;
  setDate: (date: Date) => void;
  placeHolder?: string;
  isTime?: boolean;
  styles?: {
    placeHolder?: TextStyle;
  };
};

export const DateTimeInput = ({
  placeHolder,
  styles,
  date,
  setDate,
  isTime,
}: DateTimeInputProps) => {
  const {isOpen, close, open} = useOpen();
  const clickOutRef = useClickOutside<View>(close);

  const select = (date: Date) => {
    setDate(date);
    if (isOpen) close();
  };

  return (
    <View style={[STYLES.mv10]} ref={clickOutRef}>
      <Text
        style={[
          STYLES.fs1,
          isOpen ? STYLES.colorPrimary : STYLES.colorSecondary,
          {paddingLeft: 10},
          styles?.placeHolder,
        ]}>
        {placeHolder}
      </Text>
      <Pressable
        style={[
          STYLES.border,
          STYLES.rad10,
          {
            borderColor: isOpen ? colorFormatter('primary') : undefined,
          },
        ]}
        onPress={open}>
        <DatePicker
          modal
          mode={isTime ? 'time' : 'date'}
          open={isOpen}
          date={date}
          minuteInterval={15}
          onDateChange={close}
          onConfirm={select}
          onCancel={close}
        />
        <Text
          style={[
            STYLES.bold,
            STYLES.fs2,
            isOpen ? STYLES.colorPrimary : STYLES.colorSecondary,
            STYLES.ph10,
            STYLES.pv10,
          ]}>
          {isTime ? toTimeString(date) : toShortString(date)}
        </Text>
      </Pressable>
    </View>
  );
};
