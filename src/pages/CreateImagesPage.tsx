import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  Text,
  View,
} from 'react-native';
import {STYLES, ScreenHeight, ScreenWidth} from '../Styles';
import {CreateImagesProps} from '../navigation';
import {useEvent} from '../providers';
import {
  useCreateEventImages,
  useGetDraft,
  useLog,
  useOpen,
  useSetHeader,
} from '../hooks';
import {useDrawerStatus} from '@react-navigation/drawer';
import {
  BorderButton,
  BottomSheet,
  ImageInput,
  Slider,
  TapIcon,
} from '../components';

import ImagePicker, {
  CropRect,
  openPicker,
} from 'react-native-image-crop-picker';
import {TryCatch, logImage, stringify} from '../utils';
import {
  AllMyImageCropTypes,
  DefaultMyImageCroping,
  MyImage,
  MyImageCrop,
  MyImageCropType,
} from '../interfaces';
import {useEffect, useRef, useState} from 'react';
import {MyImageComponent} from '../components/images';
import {ScrollView} from 'react-native-gesture-handler';

export const CreateImagesPage = ({navigation, route}: CreateImagesProps) => {
  const draftId = route.params?.draftId;
  const {event} = useEvent();
  const drawerStatus = useDrawerStatus();
  const isOpen = drawerStatus === 'open';
  useGetDraft(draftId, false);
  useSetHeader(
    {
      title: 'Create Event',
      subTitle: 'Basic Info',
      icon1: {
        name: isOpen ? 'close' : 'menue',
        hidden: false,
        onPress: () => {
          navigation.toggleDrawer();
        },
      },

      icon4: {
        hidden: true,
      },
    },
    [isOpen],
  );

  const log = useLog(true);

  /**
   * Create Events State
   */
  const {
    images,
    index: allImageIndex,
    setIndex: setAllImageIndex,
    addImage,
  } = useCreateEventImages();
  const {
    isOpen: openSheet,
    open: sheetOpen,
    close: sheetClose,
    toggle: sheetToggle,
  } = useOpen();
  const {
    isOpen: useNewImage,
    open: useNewImageTrue,
    close: useNewImageFalse,
  } = useOpen();
  const selectedImage = images.find((_, i) => i === allImageIndex);

  /**
   * Image Input
   */

  const openImagePicker = (i: number) => {
    onClose();
    TryCatch(
      async () => {
        const img = await ImagePicker.openPicker({
          width: 300,
          height: 400,
        });
        const validTypes = ['jpg', 'jpeg', 'png', 'webp'];

        const image = images.find((_, j) => i === j);

        let name = img.filename;
        let type = img.mime
          .split('/')
          .find((_, i, arr) => i === arr.length - 1)
          ?.toLowerCase();

        if (!name) throw new Error(`File must have a name`);
        if (!type || !validTypes.includes(type))
          throw new Error(`Invalid image type: ${type}`);

        let url = img.path;
        let newImage: MyImage = {
          name,
          url,
          type,
          imageId: name,
          cropped: [...DefaultMyImageCroping],
        };

        if (image) {
          newImage = image;
          image.url = url;
          image.type = type;
        }

        log(`Image Ready To ${image ? 'Edit' : 'Add'}`);
        log(`${stringify(newImage)}`);
        addImage(i, newImage);
      },
      err => {
        log(`Image Picker Err: ${err}`);
      },
    );
  };

  const openCropImagePicker = () => {
    TryCatch(
      async () => {
        const img = await ImagePicker.openPicker({
          width: 300,
          height: 400,
          cropping: true,
        });
        const validTypes = ['jpg', 'jpeg', 'png', 'webp'];

        let name = img.filename;

        if (!name) throw new Error(`File must have a name`);

        let type = name
          .split('.')
          .find((_, i, arr) => i === arr.length - 1)
          ?.toLowerCase();

        if (!type || !validTypes.includes(type))
          throw new Error(`Invalid image type: ${type}`);

        let url = img.path;

        let newImage: MyImage = {
          name,
          url,
          type,

          imageId: name,
          cropped: [...DefaultMyImageCroping],
        };

        log(`Picked Cropped Image Ready To Add`);
        log(`${stringify(newImage)}`);
        // setImage(newImage);
      },
      err => {
        log(`Crop Image Picker Err: ${err}`);
      },
    );
  };

  const openCropper = (cropType: MyImageCropType) => () => {
    TryCatch(
      async () => {
        if (!selectedImage) throw new Error(`Must select an image to crop`);
        log(`Image Before`, false);
        log(`${stringify(selectedImage.url)}`);
        const img = await ImagePicker.openCropper({
          path: selectedImage.url,
          width: 300,
          height: 400,
          mediaType: 'photo',
        });
        const validTypes = ['jpg', 'jpeg', 'png', 'webp'];

        let type = img.mime
          .split('/')
          .find((_, i, arr) => i === arr.length - 1)
          ?.toLowerCase();
        let name =
          img.filename ?? `${cropType}-${selectedImage.imageId}.${type}`;
        let url = img.path;
        let cropRect = img.cropRect;

        // log(`${stringify(img)}`);

        if (!name) throw new Error(`File must have a name`);
        if (cropRect === undefined || cropRect === null)
          throw new Error(`File must dimensions to crop`);
        if (!type || !validTypes.includes(type))
          throw new Error(`Invalid image type: ${type}`);

        let cropping = [...selectedImage.cropped].map(val => {
          if (val.cropType !== cropType) return val;
          val.crop = {
            x: (cropRect as CropRect).x,
            y: (cropRect as CropRect).y,
          };
          val.url = url;
          val.name = name;
          return val;
        });

        let newImage: MyImage = {
          ...selectedImage,
          cropped: cropping,
        };

        log(`Cropped Image Ready To Add`);
        log(`${stringify(newImage)}`);
        // setImage(newImage);
      },
      err => {
        log(`Crop Image Picker Err: ${err}`);
      },
    );
  };

  /**
   * Bottom Sheet and input handlers
   */

  const onInputPress = (i: number) => () => {
    if (!images[i]) {
      useNewImageTrue();
    }

    sheetToggle();
    if (images[i]) setAllImageIndex(i);
  };

  const onCameraPress = () => {
    if (useNewImage) {
      useNewImageFalse();
      // return openImagePicker(images.length);
    }

    if (allImageIndex < 0 || allImageIndex > images.length - 1) return;

    // openImagePicker(allImageIndex)
  };

  const onPickerPress = () => {
    let callable = () => openImagePicker(allImageIndex);
    if (useNewImage) {
      useNewImageFalse();
      callable = () => openImagePicker(images.length);
    }

    if (allImageIndex < 0 || allImageIndex > images.length - 1) return;

    callable();
  };

  const onClose = () => {
    useNewImageFalse();
    sheetClose();
  };

  /**
   * Slider
   */

  // const scrollRef = useRef<ScrollView | null>(null);
  // const offsetX = useRef<number>(0);

  // useEffect(() => {
  //   if (!scrollRef.current) return;

  //   if (offsetX.current === ScreenWidth * allImageIndex) return;

  //   scrollRef.current.scrollTo({
  //     x: ScreenWidth * allImageIndex,
  //     animated: true,
  //   });
  // }, [allImageIndex]);

  // const onScrollEnd =
  //   (withMomemntum: boolean) =>
  //   ({
  //     nativeEvent: {
  //       velocity,
  //       contentOffset: {x: cOffsetX},
  //     },
  //   }: NativeSyntheticEvent<NativeScrollEvent>) => {
  //     if (withMomemntum && velocity && velocity.x > 2) return;

  //     let decimalIndex = cOffsetX / ScreenWidth;
  //     let isWholeNumber = decimalIndex % 1 === 0;

  //     if (!isWholeNumber) return;

  //     offsetX.current = cOffsetX;
  //     setAllImageIndex(decimalIndex);
  //   };

  return (
    <View style={[STYLES.page, STYLES.relative, STYLES.flexCol]}>
      <ScrollView style={[STYLES.flex]}>
        <Slider
          arrows
          index={allImageIndex}
          total={images.length}
          setIndex={setAllImageIndex}
          style={{root: {height: ScreenHeight / 3}}}>
          {images.length === 0 ? (
            <View
              style={[
                STYLES.flex,
                STYLES.center,
                STYLES.height100,
                {
                  width: ScreenWidth,
                },
              ]}>
              <Text style={[STYLES.colorWhite, STYLES.fs3, STYLES.bold]}>
                Add Image
              </Text>
            </View>
          ) : (
            images.map(image => {
              return (
                <View
                  key={image.imageId}
                  style={[
                    STYLES.height100,
                    {
                      width: ScreenWidth,
                    },
                  ]}>
                  <MyImageComponent type="header" image={image} />
                </View>
              );
            })
          )}
        </Slider>

        <View style={[STYLES.flexRow, STYLES.center, {flexWrap: 'wrap'}]}>
          {images.map((image, i) => {
            return (
              <ImageInput key={i} image={image} onPress={onInputPress(i)} />
            );
          })}
          <ImageInput onPress={onInputPress(images.length)} />
        </View>
      </ScrollView>

      <View style={[STYLES.mv15, STYLES.ph30]}>
        <BorderButton
          onPress={() => {
            // if (image) log(`${stringify(logImage(image))}`);
          }}
          text="Next"
        />
      </View>

      <BottomSheet
        open={openSheet && useNewImage}
        setOpen={val => (val ? sheetOpen() : onClose())}>
        <View style={[STYLES.ph30, STYLES.pv30, {paddingTop: 0}]}>
          <BorderButton text="Take Photo" onPress={onCameraPress} />
          <BorderButton text="Choose Photo" onPress={onPickerPress} />
          <BorderButton text="Close" onPress={onClose} />
        </View>
      </BottomSheet>

      <BottomSheet
        open={openSheet && !useNewImage}
        setOpen={val => (val ? sheetOpen() : onClose())}>
        <View style={[STYLES.ph30, STYLES.pv30, {paddingTop: 0}]}>
          <BorderButton text="Take Photo" onPress={onCameraPress} />
          <BorderButton text="Choose Photo" onPress={onPickerPress} />
          <BorderButton text="Crop Photo" onPress={() => {}} />
          <BorderButton text="Remove Photo" onPress={() => {}} />
          <BorderButton text="Close" onPress={onClose} />
        </View>
      </BottomSheet>
    </View>
  );
};
