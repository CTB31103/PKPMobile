import {Pressable, Text, View} from 'react-native';
import {STYLES} from '../../Styles';
import {MyImage} from '../../interfaces';
import {MyImageComponent} from '../images';
import {MyIcon} from '../Icons';
import {LoadingModal} from '../modals';

type ImageInputProps = {
  image?: MyImage;
  disabled?: boolean;
  loading?: boolean;
  onPress?: () => void;
};

export const ImageInput = ({
  image,
  disabled,
  loading,
  onPress,
}: ImageInputProps) => {
  const myOnPress = () => {
    if (disabled) return;
    if (onPress) onPress();
  };

  return (
    <Pressable
      onPress={myOnPress}
      disabled={disabled}
      style={({pressed}) => [
        STYLES.mh15,
        STYLES.mv15,
        STYLES.relative,
        {
          width: 150,
          height: 150,
        },
      ]}
      children={({pressed}) => (
        <View
          style={[
            STYLES.relative,
            STYLES.flex,
            STYLES.width100,
            STYLES.height100,
            STYLES.rad10,
            STYLES.center,
            STYLES.overFlowHide,
          ]}>
          <LoadingModal loading={loading} />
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
