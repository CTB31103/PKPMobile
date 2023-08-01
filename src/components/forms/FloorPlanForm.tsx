import {View} from 'react-native';
import {useCreateFloorPlan} from '../../hooks';
import {BaseFloorTypes, IFloorPlan} from '../../interfaces';
import {STYLES} from '../../Styles';
import {NumberInput, OptionInput} from '../inputs';
import {capitalizeWords} from '../../utils';

type FloorPlanFormProps = {
  floorPlan?: IFloorPlan;
  addFloorPlan: (val: IFloorPlan) => void;
};

export const FloorPlanForm = ({
  floorPlan,
  addFloorPlan,
}: FloorPlanFormProps) => {
  const {
    floorType,
    setFloorType,
    allFloorTypes,
    exitCount,
    setExitCount,
    barCount,
    setBarCount,
    restroomCount,
    setRestroomCount,
  } = useCreateFloorPlan({
    addFloorPlan,
    floorPlan,
  });
  return (
    <View style={[STYLES.width100]}>
      <OptionInput
        placeHolder="Floor Level"
        value={floorType}
        setValue={val => setFloorType(val as BaseFloorTypes)}
        options={allFloorTypes.map(type => ({
          key: type,
          value: type,
          text: capitalizeWords(type),
        }))}
      />
      <NumberInput
        placeHolder="Exit Count"
        number={exitCount}
        setNumber={setExitCount}
      />
      <NumberInput
        placeHolder="Bar Count"
        number={barCount}
        setNumber={setBarCount}
      />
      <NumberInput
        placeHolder="Restroom Count"
        number={restroomCount}
        setNumber={setRestroomCount}
      />
    </View>
  );
};
