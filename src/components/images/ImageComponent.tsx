import {Image} from 'react-native';
import {STYLES} from '../../Styles';

type ImageComponentProps = {
  src: string;
};

export const ImageComponent = ({src}: ImageComponentProps) => {
  return (
    <Image
      source={{uri: src}}
      style={[
        STYLES.absolute,
        STYLES.width100,
        STYLES.height100,
        {top: 0, left: 0},
      ]}
    />
  );
};
