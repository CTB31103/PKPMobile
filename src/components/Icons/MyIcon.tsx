import {StyleProp, ViewStyle} from 'react-native';
import React from 'react';
import EntypoIcon from 'react-native-vector-icons/Entypo';
import MatCommIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import MatIcon from 'react-native-vector-icons/MaterialIcons';
import FAIcon from 'react-native-vector-icons/FontAwesome';
import FeatherIcon from 'react-native-vector-icons/Feather';
import IonIcon from 'react-native-vector-icons/Ionicons';
import OctIcon from 'react-native-vector-icons/Octicons';
import Animated from 'react-native-reanimated';

import {STYLES} from '../../Styles';
import {colorFormatter} from '../../utils';

export type AllIconProps = {
  size: number;
  color: string;
};

export type MyIconProps = Partial<AllIconProps> & {
  name: IconNames;
  backgroundColor?: string;
  styles?: StyleProp<ViewStyle>;
};

export type IconNames =
  | 'left'
  | 'right'
  | 'up'
  | 'down'
  | 'calendar'
  | 'menue'
  | 'camera'
  | 'twitter'
  | 'insta'
  | 'linkedIn'
  | 'faceBook'
  | 'dotMenue'
  | 'trash'
  | 'close'
  | 'ticket'
  | 'playingCards'
  | 'edit'
  | 'user'
  | 'userOutline'
  | 'heart'
  | 'heartOutline'
  | 'search'
  | 'upload'
  | 'message'
  | 'load'
  | 'create'
  | 'save'
  | 'card'
  | 'add'
  | 'eye'
  | 'eyeSlash'
  | 'home'
  | 'bell'
  | 'buisness'
  | 'bank'
  | 'stack'
  | 'star'
  | 'starFill'
  | 'city';

const AllIcons = {
  left: (props: AllIconProps) => <EntypoIcon {...props} name="chevron-left" />,
  right: (props: AllIconProps) => (
    <EntypoIcon {...props} name="chevron-right" />
  ),
  up: (props: AllIconProps) => <EntypoIcon {...props} name="chevron-up" />,
  down: (props: AllIconProps) => <EntypoIcon {...props} name="chevron-down" />,
  calendar: (props: AllIconProps) => <EntypoIcon {...props} name="calendar" />,

  menue: (props: AllIconProps) => <EntypoIcon {...props} name="menu" />,

  camera: (props: AllIconProps) => <EntypoIcon {...props} name="camera" />,
  twitter: (props: AllIconProps) => <EntypoIcon {...props} name="twitter" />,
  insta: (props: AllIconProps) => <EntypoIcon {...props} name="instagram" />,
  linkedIn: (props: AllIconProps) => (
    <EntypoIcon {...props} name="linkedin-with-circle" />
  ),
  faceBook: (props: AllIconProps) => (
    <EntypoIcon {...props} name="facebook-with-circle" />
  ),
  dotMenue: (props: AllIconProps) => (
    <EntypoIcon {...props} name="dots-three-vertical" />
  ),

  trash: (props: AllIconProps) => <MatCommIcon {...props} name="trash-can" />,
  bank: (props: AllIconProps) => <MatCommIcon {...props} name="bank" />,
  close: (props: AllIconProps) => <MatCommIcon {...props} name="close-thick" />,
  city: (props: AllIconProps) => <MatCommIcon {...props} name="home-city" />,
  ticket: (props: AllIconProps) => (
    <MatCommIcon {...props} name="ticket-confirmation" />
  ),
  playingCards: (props: AllIconProps) => (
    <MatCommIcon {...props} name="cards" />
  ),

  edit: (props: AllIconProps) => <MatIcon {...props} name="edit" />,

  user: (props: AllIconProps) => <FAIcon {...props} name="user" />,
  userOutline: (props: AllIconProps) => <FAIcon {...props} name="user-o" />,
  heart: (props: AllIconProps) => <FAIcon {...props} name="heart" />,
  heartOutline: (props: AllIconProps) => <FAIcon {...props} name="heart-o" />,
  search: (props: AllIconProps) => <FAIcon {...props} name="search" />,

  upload: (props: AllIconProps) => <FeatherIcon {...props} name="upload" />,
  message: (props: AllIconProps) => (
    <FeatherIcon {...props} name="message-circle" />
  ),
  load: (props: AllIconProps) => <FeatherIcon {...props} name="loader" />,

  create: (props: AllIconProps) => <IonIcon {...props} name="create" />,
  save: (props: AllIconProps) => <IonIcon {...props} name="save" />,
  card: (props: AllIconProps) => <IonIcon {...props} name="card" />,
  add: (props: AllIconProps) => <IonIcon {...props} name="add-circle" />,
  eye: (props: AllIconProps) => <IonIcon {...props} name="eye" />,
  eyeSlash: (props: AllIconProps) => <IonIcon {...props} name="eye-off" />,

  home: (props: AllIconProps) => <OctIcon {...props} name="home" />,
  bell: (props: AllIconProps) => <OctIcon {...props} name="bell-fill" />,
  buisness: (props: AllIconProps) => <OctIcon {...props} name="briefcase" />,
  stack: (props: AllIconProps) => <OctIcon {...props} name="stack" />,
  star: (props: AllIconProps) => <OctIcon {...props} name="star" />,
  starFill: (props: AllIconProps) => <OctIcon {...props} name="star-fill" />,
};

export const MyIcon = (props: MyIconProps) => {
  const {name, size, backgroundColor, styles, color} = props;
  const Icon = AllIcons[name];

  const mySize = size ?? STYLES.fs2.fontSize;
  const myColor = color ?? STYLES.bgPrimary.backgroundColor;

  return (
    <Animated.View
      style={[
        STYLES.flex,
        STYLES.center,

        {
          minWidth: mySize * 1.5,
          minHeight: mySize * 1.5,
          borderRadius: mySize * 1.5,
          backgroundColor: colorFormatter(backgroundColor ?? undefined),
        },
        styles,
      ]}>
      <Icon size={mySize} color={colorFormatter(myColor) as string} />
    </Animated.View>
  );
};
