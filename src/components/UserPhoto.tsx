import {Pressable, View} from 'react-native';
import {MyIcon} from './Icons';
import {colorFormatter} from '../utils';

type UserPhotoType = {
  size?: number;
  onPress?: () => void;
};

export const UserPhoto = ({size, onPress}: UserPhotoType) => {
  const dimension = size ? 50 * size : 50;
  return (
    <Pressable
      style={({pressed}) => [
        {
          width: dimension,
          height: dimension,
          borderRadius: dimension,
          backgroundColor: colorFormatter(
            onPress && pressed ? 'primary' : 'secondary',
          ),
        },
      ]}
      children={({pressed}) => (
        <MyIcon name="userOutline" size={dimension / 2} color={'white'} />
      )}
    />
  );
};
