import { MyImage, MyImageCrop } from "../interfaces";
import { isMyUrl } from "./Base64";

export const log = (msg: string, space: boolean = true) => {
  console.log(msg);
  if (space) console.log(``);
};

export const logUrl = (url?: string) =>
  url ? (isMyUrl(url) ? url : url.substring(0, 10)) : url;
export const logCrop = (crop: MyImageCrop): MyImageCrop => ({
  ...crop,
  url: logUrl(crop.url),
});
export const logImage = (image: MyImage): MyImage => ({
  ...image,
  url: logUrl(image.url) as string,
  cropped: image.cropped.map((val) => logCrop(val)),
});
