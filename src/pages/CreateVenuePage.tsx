import {ScrollView, Text, View} from 'react-native';
import {STYLES} from '../Styles';
import {
  UseCreateTicketLocationValue,
  UseCreateVenueValue,
  useCreateEventVenue,
  useCreateTicketLocation,
  useCreateVenue,
  useDims,
  useErrorMessage,
  useInit,
  useLog,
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
  Separator,
  TextInp,
  TitleHeader,
} from '../components';
import {IFloorPlan, VenueKind} from '../interfaces';

export const CreateVenuePage = ({navigation, route}: CreateVenueProps) => {
  const Log = useLog(true);
  const {venueKind, venue: routeVenue} = route.params;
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

  const uiStateProps =
    venueKind === VenueKind.HostVenu
      ? useCreateVenue()
      : useCreateTicketLocation();

  const {
    addressProps,
    name,
    setName,
    error,
    generateError,
    loading,
    submit,
    success,
  } = uiStateProps;

  let {
    capacity,
    setCapacity,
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
  } =
    venueKind === VenueKind.HostVenu
      ? (uiStateProps as UseCreateVenueValue)
      : ({} as Partial<UseCreateVenueValue>);

  let {minPrice, maxPrice, setMaxPrice, setMinPrice} =
    venueKind === VenueKind.TicketVenu
      ? (uiStateProps as UseCreateTicketLocationValue)
      : ({} as Partial<UseCreateTicketLocationValue>);

  const ticketLocationStateExists =
    minPrice !== undefined &&
    maxPrice !== undefined &&
    setMaxPrice !== undefined &&
    setMinPrice !== undefined;

  // const {
  //   // name,
  //   // setName,
  //   // capacity,
  //   // setCapacity,
  //   // // addressProps,
  //   // maxFloorPlans,
  //   // render,
  //   // floorPlans,
  //   // addFloorPlan,
  //   // addRender,
  //   // removeFloorPlan,
  //   // ammenities,
  //   // allAmmenities,
  //   // addAmmenity,
  //   // removeAmmenity,
  //   // submit,
  //   // success,
  //   // loading,
  // } = useCreateVenue();
  //
  // const {} = useCreateTicketLocation();

  const {dims, onLayout} = useDims();

  useSuccess(success, () => {
    if (!success) return;

    navigation.goBack();
  });

  useErrorMessage({error, generateMessage: generateError});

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
          {capacity && setCapacity ? (
            <NumberInput
              placeHolder="Venue Capacity"
              number={capacity}
              setNumber={setCapacity}
            />
          ) : null}
          <AddressInputs {...addressProps} />

          {render ? (
            <>
              <TitleHeader
                center
                title="Floor Plans"
                styles={{root: {marginBottom: 0}}}
              />
              <View>
                {render.map((_, index) => {
                  if (!floorPlans || !render) return null;

                  const floorPlan =
                    floorPlans.length - 1 >= index
                      ? floorPlans[index]
                      : undefined;
                  const onAdd = (plan: IFloorPlan) =>
                    addFloorPlan && addFloorPlan(index, plan);
                  return (
                    <View key={index}>
                      <FloorPlanForm
                        floorPlan={floorPlan}
                        addFloorPlan={onAdd}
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
                            onPress={() =>
                              removeFloorPlan && removeFloorPlan(index)
                            }
                          />
                        </View>
                      ) : null}
                      {render &&
                      maxFloorPlans &&
                      floorPlans &&
                      addRender &&
                      render.length < maxFloorPlans &&
                      index === render.length - 1 &&
                      floorPlans.length - 1 === index ? (
                        <View style={[STYLES.center]}>
                          <BorderButton
                            text="Add Floor Plan"
                            onPress={addRender}
                          />
                        </View>
                      ) : null}
                    </View>
                  );
                })}
              </View>
            </>
          ) : null}

          {allAmmenities ? (
            <>
              <TitleHeader
                center
                title="Ammenities"
                styles={{root: {marginBottom: 0}}}
              />
              {allAmmenities.map(ammenity => {
                if (!ammenities) return null;

                const isSelected = ammenities.includes(ammenity);
                const index = ammenities.findIndex(val => val === ammenity);

                return (
                  <CheckBox
                    key={ammenity}
                    placeHolder={ammenity}
                    value={isSelected}
                    onPress={
                      isSelected
                        ? () => removeAmmenity && removeAmmenity(index)
                        : () => addAmmenity && addAmmenity(ammenity)
                    }
                  />
                );
              })}
            </>
          ) : null}

          {ticketLocationStateExists ? (
            <>
              <TitleHeader
                title="Ticket Info"
                center
                styles={{root: {marginBottom: 0}}}
              />
              <NumberInput
                placeHolder="Max Price"
                number={maxPrice as number}
                setNumber={setMaxPrice as (num: number) => void}
              />
              <NumberInput
                placeHolder="Min Price"
                number={minPrice as number}
                setNumber={setMinPrice as (num: number) => void}
              />
            </>
          ) : null}
        </View>
      </ScrollView>
      <View style={[STYLES.center, STYLES.ph30]}>
        <BorderButton loading={loading} text="Create Venue" onPress={submit} />
      </View>
    </View>
  );
};
