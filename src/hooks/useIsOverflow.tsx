import {LayoutChangeEvent} from 'react-native';
import {useDims, useLog, useOnChange} from './';
import {useEffect} from 'react';

type UseIsOverflowProps = {
  width: number;
  height: number;
  logs?: boolean;
};

type UseIsOverflowType = [
  ({nativeEvent: {layout}}: LayoutChangeEvent) => void,
  {
    height: number;
    width: number;
    x: number;
    y: number;
  },
  boolean,
  boolean,
  number,
  number,
];

export const useIsOverflow = ({
  height,
  width,
  logs,
}: UseIsOverflowProps): UseIsOverflowType => {
  const Log = useLog(logs);
  const {onLayout, dims: mainDims} = useDims();

  const [overFlowY, setOverFlowY, overFlowYChange] = useOnChange(false);
  const [overFlowX, setOverFlowX, overFlowXChange] = useOnChange(false);

  useEffect(() => {
    Log(`Root: ${height}`, false);
    Log(`Inside: ${mainDims.height}`, false);
    Log(`OverFlowY: ${calcY()}`);
    setOverFlowY(calcY());
  }, [mainDims.height, height]);

  const calcY = () => {
    return mainDims.height > height - 10;
  };

  useEffect(() => {
    setOverFlowX(calcX());
  }, [mainDims.width, width]);

  const calcX = () => {
    return mainDims.width > width - 10;
  };

  return [
    onLayout,
    mainDims,
    overFlowY,
    overFlowX,
    overFlowYChange,
    overFlowXChange,
  ];
};
