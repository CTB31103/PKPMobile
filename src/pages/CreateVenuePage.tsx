import {ScrollView, Text, View} from 'react-native';
import {STYLES} from '../Styles';
import {
  useCreateVenue,
  useDims,
  useInit,
  useSetHeader,
  useSuccess,
} from '../hooks';
import {CreateVenueProps} from '../navigation';
import {
  AddressInputs,
  BorderButton,
  CheckBox,
  FloorPlanForm,
  NumberInput,
  OptionInput,
  Separator,
  TextInp,
  TitleHeader,
} from '../components';
import {useEffect} from 'react';
import {stringify} from '../utils';

export const CreateVenuePage = ({navigation}: CreateVenueProps) => {
  useSetHeader(
    {
      title: 'Create Venue',
      icon1: {
        name: 'left',
        hidden: false,
        onPress: () => {
          navigation.goBack();
        },
      },
      icon2: {
        hidden: true,
      },
      icon3: {
        hidden: true,
      },
      icon4: {
        hidden: true,
      },
    },
    [],
    0,
  );

  const {
    name,
    setName,
    capacity,
    setCapacity,
    addressProps,
    maxFloorPlans,
    render,
    floorPlans,
    addFloorPlan,
    addRender,
    removeFloorPlan,
    ammenities,
    allAmmenities,
    addAmmenity,
    removeAmmenity,
    submit,
    success,
    loading,
  } = useCreateVenue();

  const {dims, onLayout} = useDims();

  useSuccess(success, () => {
    if (!success) return;

    navigation.goBack();
  });

  return (
    <View style={[STYLES.page]}>
      <ScrollView
        contentContainerStyle={[
          {height: dims.height > 0 ? dims.height + 20 : undefined},
        ]}
        style={[STYLES.ph30]}>
        <View onLayout={onLayout}>
          <TextInp
            styles={{root: {marginTop: 20}}}
            placeHolder="Venue Name"
            text={name}
            setText={setName}
          />
          <NumberInput
            placeHolder="Venue Capacity"
            number={capacity}
            setNumber={setCapacity}
          />
          <AddressInputs {...addressProps} />
          <TitleHeader
            center
            title="Floor Plans"
            styles={{root: {marginBottom: 0}}}
          />
          <View>
            {render.map((_, index) => {
              const floorPlan =
                floorPlans.length - 1 >= index ? floorPlans[index] : undefined;
              return (
                <View key={index}>
                  <FloorPlanForm
                    floorPlan={floorPlan}
                    addFloorPlan={plan => addFloorPlan(index, plan)}
                  />
                  {index < render.length - 1 ? (
                    <Separator style={{marginTop: 15}} />
                  ) : null}
                  {index > 0 &&
                  index === render.length - 1 &&
                  floorPlans.length - 1 === index ? (
                    <View style={[STYLES.center]}>
                      <BorderButton
                        colors={{
                          active: {
                            text: 'teritiary-opaque',
                            border: 'teritiary-opaque',
                          },
                          both: {
                            text: 'teritiary',
                            border: 'teritiary',
                            background: 'transparent',
                          },
                        }}
                        text="Remove Floor plan"
                        onPress={() => removeFloorPlan(index)}
                      />
                    </View>
                  ) : null}
                  {render.length < maxFloorPlans &&
                  index === render.length - 1 &&
                  floorPlans.length - 1 === index ? (
                    <View style={[STYLES.center]}>
                      <BorderButton text="Add Floor Plan" onPress={addRender} />
                    </View>
                  ) : null}
                </View>
              );
            })}
          </View>

          <TitleHeader
            center
            title="Ammenities"
            styles={{root: {marginBottom: 0}}}
          />
          {allAmmenities.map(ammenity => {
            const isSelected = ammenities.includes(ammenity);
            const index = ammenities.findIndex(val => val === ammenity);

            return (
              <CheckBox
                key={ammenity}
                placeHolder={ammenity}
                value={isSelected}
                onPress={
                  isSelected
                    ? () => removeAmmenity(index)
                    : () => addAmmenity(ammenity)
                }
              />
            );
          })}
        </View>
      </ScrollView>
      <View style={[STYLES.center, STYLES.ph30]}>
        <BorderButton loading={loading} text="Create Venue" onPress={submit} />
      </View>
    </View>
  );
};
