import {View} from 'react-native';
import {useCreateEventInfo, useDebounce, useSetHeader} from '../../../hooks';
import {TextInp} from '../../inputs';

type CreateEventInfoForm = {};

export const CreateEventInfoForm = () => {
  const {title, setTitle, desc, setDesc, loading, submit} =
    useCreateEventInfo();
  useDebounce(
    ran => {
      if (ran === 0) return;
      submit();
    },
    [title, desc],
    300,
  );

  useSetHeader(
    {
      title: 'Create Event',
      subTitle: 'Basic Info',
      // icon1: {
      //   name: isOpen ? 'close' : 'menue',
      //   hidden: false,
      //   onPress: () => {
      //     navigation.toggleDrawer();
      //   },
      // },

      icon4: {
        name: 'save',
        inactiveColor: 'secondary-opaque',
        activeColor: 'secondary-opaque',
        hidden: loading ? false : true,
      },
    },
    [loading],
    0,
  );

  return (
    <View>
      <TextInp text={title} setText={setTitle} placeHolder="Event Title" />
      <TextInp
        large
        text={desc}
        setText={setDesc}
        placeHolder="Event Description"
      />
    </View>
  );
};
