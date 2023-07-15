import {View} from 'react-native';
import {Separator, TitleHeader} from '../../separators';
import {useCreateEventDates, useSetHeader} from '../../../hooks';
import {EventDateInput} from '../../inputs';
import {STYLES} from '../../../Styles';
import {BorderButton} from '../../buttons';

export const CreateEventDatesForm = () => {
  const {
    loading,
    dates,
    addDate,
    addRender,
    canAddRender,
    error,
    maxDates,
    fromInit,
    render,
    removeDate,
    success,
  } = useCreateEventDates();
  useSetHeader(
    {
      title: 'Create Event',
      subTitle: 'Basic Info',
      // icon1: {
      //   name: isOpen ? 'close' : 'menue',
      //   hidden: false,
      //   onPress: () => {
      //     navigation.toggleDrawer();
      //   },
      // },

      icon4: {
        name: 'save',
        inactiveColor: 'secondary-opaque',
        activeColor: 'secondary-opaque',
        hidden: loading ? false : true,
      },
    },
    [loading],
    0,
  );

  return (
    <View>
      <TitleHeader
        styles={{root: {marginBottom: 0}}}
        title="Event Dates"
        center
      />

      {render.map((_, index) => {
        const isFirst = index === 0;
        const hasValue = index <= dates.length - 1;
        const isLast = index === render.length - 1;
        const isLoading = loading === index;
        const value = hasValue ? dates[index] : undefined;

        return (
          <View key={index}>
            <EventDateInput
              lastDate={isFirst ? undefined : dates[index - 1]}
              value={value}
              setValue={date => addDate(index, date)}
            />

            {!isLast ? <Separator style={STYLES.mv10} /> : undefined}
          </View>
        );
      })}

      {canAddRender() ? (
        <View style={[STYLES.width100, STYLES.center]}>
          <BorderButton
            // styles={{ div: { width: 300, margin: "10px 0px" } }}

            text="Add Day"
            onPress={addRender}
          />
        </View>
      ) : undefined}
    </View>
  );
};
