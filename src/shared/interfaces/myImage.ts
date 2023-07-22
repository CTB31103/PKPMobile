import {sortCroppedImageTypes} from '../utils';

export type MyImage = {
  imageId: string;
  url: string;
  name: string;
  type: string;
  cropped: MyImageCrop[];
};

export type MyImageCropType = 'header' | 'small';

export const AllMyImageCropTypes: MyImageCropType[] = ['header', 'small'].sort(
  sortCroppedImageTypes as (a: string, b: string) => number,
) as MyImageCropType[];

export const AllAspectRatios: AspectRatio[] = [
  {value: 1, text: '1'},
  {value: 4 / 3, text: '4/3'},
  {value: 16 / 9, text: '16/9'},
];

export const DefaultMyImageCroping = AllMyImageCropTypes.map(val => ({
  cropType: val,
  aspectRatio: AllAspectRatios[0],
  crop: {x: 0, y: 0},
  zoom: 1,
}));

export type MyImageCrop = {
  cropType: MyImageCropType;
  zoom: number;
  aspectRatio: AspectRatio;
  crop: XY;
  url?: string;
  name?: string;
};

export type IArea = {
  width: number;
  height: number;
  x: number;
  y: number;
};

export type XY = {
  x: number;
  y: number;
};

export type AspectRatio = {value: number; text: string};
