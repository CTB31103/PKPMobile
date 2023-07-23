import {Text, View} from 'react-native';
import {Slider} from '../../Slider';
import {STYLES, ScreenHeight, ScreenWidth} from '../../../Styles';
import {BorderButton} from '../../buttons';
import {TryCatch, capitalizeWords} from '../../../utils';
import {
  AllAspectRatios,
  AllMyImageCropTypes,
  AspectRatio,
  MyImage,
  MyImageCropType,
} from '../../../interfaces';
import {MyImageComponent} from '../../images';
import {Loading} from '../../Icons';
import {ImageInput, OptionInput} from '../../inputs';
import {useLog} from '../../../hooks';
import ImagePicker, {CropRect} from 'react-native-image-crop-picker';
import {useEffect, useState} from 'react';

type CropImageFormProps = {
  index: number;
  image?: MyImage;
  setIndex: (val: number) => void;
  addImage: (val: MyImage) => void;
  loading?: boolean;
};

export const CropImageForm = ({
  index,
  image,
  setIndex,
  addImage,
  loading,
}: CropImageFormProps) => {
  const log = useLog(true);
  const cropImageTypes = AllMyImageCropTypes;
  const allAspectRatios = AllAspectRatios;

  const cropping = image ? image.cropped[index] : undefined;

  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(
    cropping?.aspectRatio ?? allAspectRatios[0],
  );

  const getRatioWidth = () => {
    let numbers = aspectRatio.text.split('/').map(s => parseInt(s));

    if (numbers.length < 2) return numbers[0] * 400;

    return numbers[0] * 100;
  };

  const getRatioHeight = () => {
    let numbers = aspectRatio.text.split('/').map(s => parseInt(s));

    if (numbers.length < 2) return numbers[0] * 400;

    return numbers[1] * 100;
  };

  const openCropper = (cropType: MyImageCropType) => () => {
    TryCatch(
      async () => {
        if (!image) throw new Error(`Must select an image to crop`);
        log(`Image Before`, false);
        const img = await ImagePicker.openCropper({
          path: image.url,
          width: getRatioWidth(),
          height: getRatioHeight(),

          mediaType: 'photo',
        });
        const validTypes = ['jpg', 'jpeg', 'png', 'webp'];

        let type = img.mime
          .split('/')
          .find((_, i, arr) => i === arr.length - 1)
          ?.toLowerCase();
        let name = img.filename ?? `${cropType}-${image.imageId}.${type}`;
        let url = img.path;
        let cropRect = img.cropRect;

        if (!name) throw new Error(`File must have a name`);
        if (cropRect === undefined || cropRect === null)
          throw new Error(`File must dimensions to crop`);
        if (!type || !validTypes.includes(type))
          throw new Error(`Invalid image type: ${type}`);

        let cropping = [...image.cropped].map(val => {
          if (val.cropType !== cropType) return val;
          val.crop = {
            x: (cropRect as CropRect).x,
            y: (cropRect as CropRect).y,
          };
          val.url = url;
          val.name = name;
          val.aspectRatio = aspectRatio;
          return val;
        });

        let newImage: MyImage = {
          ...image,
          cropped: cropping,
        };

        log(`Cropped Image Ready To Add`);
        // log(`${stringify(newImage)}`);
        addImage(newImage);
      },
      err => {
        log(`Crop Image Picker Err: ${err}`);
      },
    );
  };

  useEffect(() => {
    setAspectRatio(cropping?.aspectRatio ?? allAspectRatios[0]);
  }, [index, image?.url]);

  return image ? (
    <View
      style={[
        STYLES.absolute,
        STYLES.height100,
        {width: ScreenWidth, top: 0, left: ScreenWidth},
      ]}>
      <Slider
        arrows
        index={index}
        total={cropImageTypes.length}
        loading={loading}
        setIndex={setIndex}
        style={{root: [STYLES.bgSecondary, {height: ScreenHeight / 3}]}}>
        {cropImageTypes.map(val => {
          if (val === 'small')
            return (
              <View
                key={val}
                style={[
                  STYLES.height100,
                  STYLES.bgSecondary,
                  STYLES.center,
                  {
                    width: ScreenWidth,
                  },
                ]}>
                <ImageInput image={image} disabled />
              </View>
            );

          return (
            <View
              key={val}
              style={[
                STYLES.height100,
                STYLES.bgSecondary,
                STYLES.center,
                {
                  width: ScreenWidth,
                },
              ]}>
              {image ? (
                <MyImageComponent type="header" image={image} />
              ) : (
                <Loading color="white" size={STYLES.fs3.fontSize} />
              )}
            </View>
          );
        })}
      </Slider>

      <View
        style={[
          STYLES.flex,
          STYLES.center,
          STYLES.width100,
          STYLES.ph30,
          {justifyContent: 'flex-start'},
        ]}>
        <OptionInput
          placeHolder="Aspect Ratio"
          value={aspectRatio.text}
          setValue={val =>
            setAspectRatio(
              allAspectRatios.find(ratio => val === ratio.text) ??
                allAspectRatios[0],
            )
          }
          options={allAspectRatios.map(val => ({
            key: val.text,
            value: val.text,
            text: val.text,
          }))}
        />
        <BorderButton
          text={`Crop ${capitalizeWords(cropImageTypes[index])} Image`}
          onPress={openCropper(cropImageTypes[index])}
        />
      </View>
    </View>
  ) : (
    <View
      style={[
        STYLES.absolute,
        STYLES.height100,
        STYLES.center,
        {width: ScreenWidth, top: 0, left: ScreenWidth},
      ]}>
      <View style={[STYLES.center]}>
        <Text style={[STYLES.fs2, STYLES.colorSecondary]}>
          Please Select An Image To Crop
        </Text>
      </View>
    </View>
  );
};
