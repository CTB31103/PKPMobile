import {Text, View} from 'react-native';
import {STYLES, ScreenHeight, ScreenWidth} from '../Styles';
import {CreateImagesProps} from '../navigation';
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
  CropImageForm,
  ImageInput,
  Slider,
} from '../components';
import ImagePicker from 'react-native-image-crop-picker';
import {TryCatch, stringify} from '../utils';
import {DefaultMyImageCroping, MyImage} from '../interfaces';
import {useState} from 'react';
import {MyImageComponent} from '../components/images';
import {ScrollView} from 'react-native-gesture-handler';

export const CreateImagesPage = ({navigation, route}: CreateImagesProps) => {
  const draftId = route.params?.draftId;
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

  const log = useLog(false);

  /**
   * Create Events State
   */
  const {
    images,
    index: allImageIndex,
    setIndex: setAllImageIndex,
    addImage,
    removeImage,
    coverImage,
    setCoverImage,
    loading,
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
  const [pageIndex, setPageIndex] = useState(0);
  const [cropIndex, setCropIndex] = useState(0);
  const cropFormOpen = pageIndex === 1;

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
          newImage.url = url;
          newImage.type = type;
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

  const openCamera = (i: number) => {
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
          newImage.url = url;
          newImage.type = type;
        }

        log(`Camera Image Ready To ${image ? 'Edit' : 'Add'}`);
        addImage(i, newImage);
      },
      err => {
        log(`Camera Image Err: ${err}`);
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

  const onCoverPress = () => {
    sheetClose();
    if (coverImage === images.find((_, i) => i === allImageIndex)?.imageId)
      return;
    setCoverImage(allImageIndex);
  };

  const onCameraPress = () => {
    let callable = () => openCamera(allImageIndex);
    if (useNewImage) {
      useNewImageFalse();
      callable = () => openCamera(images.length);
    }

    if (allImageIndex < 0 || allImageIndex > images.length - 1)
      return setAllImageIndex(images.length - 1);

    callable();
  };

  const onPickerPress = () => {
    let callable = () => openImagePicker(allImageIndex);
    if (useNewImage) {
      useNewImageFalse();
      callable = () => openImagePicker(images.length);
    }

    if (allImageIndex < 0 || allImageIndex > images.length - 1)
      return setAllImageIndex(images.length - 1);

    callable();
  };

  const onClose = () => {
    useNewImageFalse();
    sheetClose();
  };

  const onRemove = () => {
    if (allImageIndex < 0 || allImageIndex > images.length - 1)
      return setAllImageIndex(images.length - 1);
    sheetClose();
    removeImage(allImageIndex);
  };

  /**
   * Multi form functionality
   */

  const openAll = () => {
    if (pageIndex == 0) return;
    sheetClose();
    if (cropIndex !== 0) setCropIndex(0);
    setPageIndex(0);
  };

  const openCrop = () => {
    if (pageIndex == 1) return;
    sheetClose();
    if (cropIndex !== 0) setCropIndex(0);
    setPageIndex(1);
  };

  return (
    <View style={[STYLES.page, STYLES.relative, STYLES.flexCol]}>
      <View style={[STYLES.flex, STYLES.flexRow, STYLES.relative]}>
        <Slider
          arrows={false}
          disabled={true}
          index={pageIndex}
          total={2}
          setIndex={setPageIndex}>
          <ScrollView style={[STYLES.height100, {width: ScreenWidth}]}>
            <Slider
              arrows
              index={allImageIndex}
              total={images.length}
              setIndex={setAllImageIndex}
              loading={allImageIndex === loading}
              style={{root: [STYLES.bgSecondary, {height: ScreenHeight / 3}]}}>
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
                  <ImageInput
                    loading={loading === i}
                    key={i}
                    stars={coverImage == image.imageId}
                    isCover={coverImage == image.imageId}
                    image={image}
                    onPress={onInputPress(i)}
                  />
                );
              })}
              <ImageInput
                loading={loading === images.length}
                onPress={onInputPress(images.length)}
              />
            </View>
          </ScrollView>

          <CropImageForm
            addImage={img => addImage(allImageIndex, img)}
            image={selectedImage}
            index={cropIndex}
            setIndex={setCropIndex}
            loading={allImageIndex === loading}
          />
        </Slider>
      </View>

      <View style={[STYLES.mv15, STYLES.ph30]}>
        <BorderButton
          onPress={
            cropFormOpen
              ? openAll
              : () => {
                  // if (image) log(`${stringify(logImage(image))}`);
                }
          }
          text={cropFormOpen ? 'Done' : 'Next'}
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
          <BorderButton text="Set As Cover Image" onPress={onCoverPress} />
          <BorderButton text="Take Photo" onPress={onCameraPress} />
          <BorderButton text="Choose Photo" onPress={onPickerPress} />
          <BorderButton text="Crop Photo" onPress={openCrop} />
          <BorderButton text="Remove Photo" onPress={onRemove} />
          <BorderButton text="Close" onPress={onClose} />
        </View>
      </BottomSheet>
    </View>
  );
};
