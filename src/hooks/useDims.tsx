import {useState} from 'react';
import {LayoutChangeEvent} from 'react-native';

export type Dims = {height: number; width: number; x: number; y: number};

export const useDims = () => {
  const [dims, setDims] = useState({height: 0, width: 0, x: 0, y: 0});

  const onLayout = ({nativeEvent: {layout}}: LayoutChangeEvent) => {
    setDims(layout);
  };

  return {dims, onLayout};
};
