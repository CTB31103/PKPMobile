import {Pressable} from 'react-native';
import {MyIcon} from './Icons';
import {colorFormatter} from '../utils';

type UserPhotoType = {
  size?: number;
  onPress?: () => void;
  color?: string;
};

export const UserPhoto = ({size, onPress, color}: UserPhotoType) => {
  const dimension = size ? 50 * size : 50;
  return (
    <Pressable
      style={({pressed}) => [
        {
          width: dimension,
          height: dimension,
          borderRadius: dimension,
          backgroundColor:
            color ??
            colorFormatter(onPress && pressed ? 'primary' : 'secondary'),
        },
      ]}
      children={({pressed}) => (
        <MyIcon name="userOutline" size={dimension / 2} color={'white'} />
      )}
    />
  );
};
