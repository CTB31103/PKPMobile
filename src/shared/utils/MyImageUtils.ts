import {MyImageCrop, MyImageCropType} from '../interfaces';

export const getHeaderCroppedImage = (croppedImages: MyImageCrop[]) => {
  let cropped = croppedImages.find(v => v.cropType == 'header');
  return cropped;
};

export const getSmallCroppedImage = (croppedImages: MyImageCrop[]) => {
  let cropped = croppedImages.find(v => v.cropType == 'small');
  return cropped;
};

export const sortCroppedImageArray = (croppedImages: MyImageCrop[]) => {
  return croppedImages.sort((a, b) =>
    sortCroppedImageTypes(a.cropType, b.cropType),
  );
};

export const sortCroppedImageTypes = (
  a: MyImageCropType,
  b: MyImageCropType,
) => {
  if (a == 'header') return 10;
  if (a == 'small') return 9;
  return 1;
};
