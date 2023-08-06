import {View} from 'react-native';
import {
  useCreateService,
  useErrorMessage,
  useSetHeader,
  useSuccess,
  useToast,
} from '../hooks';
import {CreateServiceProps} from '../navigation';
import {STYLES} from '../Styles';
import {BorderButton, OptionInput, TextInp} from '../components';
import {ServiceType} from '../interfaces';
import {capitalizeWords} from '../utils';
import {useSaveToast} from '../hooks/useSaveToast';

export const CreateServicePage = ({navigation, route}: CreateServiceProps) => {
  useSetHeader(
    {
      title: 'Create Service',
      icon1: {
        name: 'left',
        hidden: false,
        onPress: () => {
          navigation.goBack();
        },
      },
      icon2: {
        hidden: true,
      },
      icon3: {
        hidden: true,
      },
      icon4: {
        hidden: true,
      },
    },
    [],
    0,
  );

  const successMessage = useSaveToast();

  const {
    title,
    desc,
    serviceType,
    allServiceTypes,

    setTitle,
    setDesc,
    setServiceType,

    submit,
    success,
    loading,
    error,
  } = useCreateService();

  useSuccess(success, () => {
    if (!success) return;

    successMessage('Service Saved');
    goBack();
  });

  useErrorMessage({
    error,
    generateMessage: key => {
      if (key === 'title') return 'Missing Title';
      if (key === 'desc') return 'Missing Description';
      if (key === 'serviceType') return 'Invalid Service Type';

      if (key === 'user') return 'Must be logged in to continue';
      return '';
    },
  });

  const goBack = () => {
    navigation.goBack();
  };

  return (
    <View style={[STYLES.page, STYLES.ph30]}>
      <View style={[STYLES.flex]}>
        <TextInp placeHolder="Service Title" text={title} setText={setTitle} />
        <TextInp
          placeHolder="Service Description"
          large
          text={desc}
          setText={setDesc}
        />
        <OptionInput
          placeHolder="Service Type"
          options={allServiceTypes.map(val => ({
            key: val,
            value: val,
            text: capitalizeWords(val),
          }))}
          value={serviceType}
          setValue={val => setServiceType(val as ServiceType)}
        />
      </View>

      <View style={[STYLES.center]}>
        <BorderButton
          loading={loading}
          text="Create Service"
          onPress={submit}
        />
      </View>
    </View>
  );
};
