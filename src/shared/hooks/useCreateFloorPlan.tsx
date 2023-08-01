import {
  ALL_BASE_FLOOR_TYPES,
  BaseFloorTypes,
  IFloorPlan,
} from "../interfaces";
import { useEffect, useState } from "react";
import { stringify } from "../utils";

type UseCreateFloorPlanProps = {
  floorPlan?: IFloorPlan;
  addFloorPlan: (val: IFloorPlan) => void;
};

export const useCreateFloorPlan = ({
  addFloorPlan,
  floorPlan,
}: UseCreateFloorPlanProps) => {
  const [floorType, setFloorType] = useState<BaseFloorTypes>(
    (floorPlan?.floorType as BaseFloorTypes | undefined) ?? "First Floor"
  );
  const [exitCount, setExitCount] = useState<number>(floorPlan?.exitCount ?? 0);
  const [restroomCount, setRestroomCount] = useState<number>(
    floorPlan?.restroomCount ?? 0
  );
  const [barCount, setBarCount] = useState<number>(floorPlan?.barCount ?? 0);

  const allFloorTypes = ALL_BASE_FLOOR_TYPES;

  useEffect(() => {
    submit();
  }, [floorType, exitCount, restroomCount, barCount]);

  const submit = () => {
    let newFloorPlan: IFloorPlan = {
      floorType,
      exitCount,
      restroomCount,
      barCount,
    };

    if (stringify(floorPlan) === stringify(newFloorPlan)) return;

    addFloorPlan(newFloorPlan);
  };

  return {
    floorType,
    setFloorType,
    allFloorTypes,
    exitCount,
    setExitCount,
    restroomCount,
    setRestroomCount,
    barCount,
    setBarCount,
  };
};
