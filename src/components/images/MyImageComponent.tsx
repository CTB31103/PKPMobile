import {View} from 'react-native';
import {MyImage, MyImageCropType} from '../../interfaces';
import {ImageComponent} from './ImageComponent';
import {getHeaderCroppedImage, getSmallCroppedImage} from '../../utils';
import {useInit, useLog} from '../../hooks';

type MyImageComponentProps = {
  image: MyImage;
  type: MyImageCropType;
  logs?: boolean;
};

export const MyImageComponent = ({
  image,
  type,
  logs = false,
}: MyImageComponentProps) => {
  let src = image.url;

  const log = useLog(logs);

  if (type == 'header' && getHeaderCroppedImage(image.cropped)?.url)
    src = getHeaderCroppedImage(image.cropped)?.url as string;
  if (type == 'small' && getSmallCroppedImage(image.cropped)?.url)
    src = getSmallCroppedImage(image.cropped)?.url as string;

  useInit(() => {
    log(src);
  });

  return <ImageComponent src={src} />;
};
