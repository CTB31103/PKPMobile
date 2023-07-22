import {Pressable, Text, View} from 'react-native';
import {STYLES} from '../../Styles';
import {MyImage} from '../../interfaces';
import {MyImageComponent} from '../images';
import {MyIcon} from '../Icons';
import {useOpen} from '../../hooks';
import {log} from '../../utils';

type ImageInputProps = {
  image?: MyImage;
  onPress?: () => void;
};

export const ImageInput = ({image, onPress}: ImageInputProps) => {
  const {isOpen, open, close} = useOpen();

  const useDashed = image && image.url.length > 0 ? true : false;

  const myOnPress = () => {
    open();
    if (onPress) onPress();
    close();
  };

  const shouldBeSolid = (pressed: boolean) => {
    log(`Pressed: ${pressed}`);

    return pressed;
  };
  return (
    <Pressable
      onPress={myOnPress}
      onTouchStart={() => {
        console.log(`Touch Start`);
      }}
      onTouchEnd={() => {
        console.log(`Touch End`);
      }}
      style={({pressed}) => [
        STYLES.mh15,
        STYLES.mv15,
        {
          width: 150,
          height: 150,
        },
      ]}
      children={({pressed}) => (
        <View
          style={[
            STYLES.flex,
            STYLES.width100,
            STYLES.height100,
            STYLES.rad10,
            STYLES.center,
          ]}>
          {pressed || image ? (
            <View
              style={[
                STYLES.absolute,
                STYLES.rad10,
                STYLES.fill,
                STYLES.border,
                {zIndex: 1},
              ]}
            />
          ) : (
            <View
              style={[
                STYLES.absolute,
                STYLES.rad10,
                STYLES.fill,
                STYLES.border,
                {zIndex: 1, borderStyle: 'dashed'},
              ]}
            />
          )}
          {image ? (
            <View
              style={[
                STYLES.relative,
                STYLES.width100,
                STYLES.height100,
                STYLES.rad10,
                {overflow: 'hidden'},
              ]}>
              <MyImageComponent image={image} type="small" />
            </View>
          ) : (
            <View style={[STYLES.flexCol]}>
              <View style={[STYLES.center]}>
                <MyIcon
                  styles={[{flex: undefined}]}
                  size={STYLES.fs3.fontSize}
                  name="add"
                  color="primary"
                />
                <Text
                  style={[
                    STYLES.fs1,
                    STYLES.bold,
                    STYLES.colorSecondary,
                    STYLES.textCenter,
                    {maxWidth: '75%'},
                  ]}>
                  Add Image
                </Text>
              </View>
            </View>
          )}
        </View>
      )}
    />
  );
};
