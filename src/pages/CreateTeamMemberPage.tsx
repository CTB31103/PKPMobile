import {Text, View} from 'react-native';
import {CreateTeamMemberProps} from '../navigation';
import {
  useCreateTeamMember,
  useErrorMessage,
  useSetHeader,
  useSuccess,
} from '../hooks';
import {BorderButton, TextInp, UserPhoto} from '../components';
import {STYLES} from '../Styles';
import {capitalizeWords} from '../utils';
import {useSaveToast} from '../hooks/useSaveToast';

export const CreateTeamMemberPage = ({navigation}: CreateTeamMemberProps) => {
  const saveToast = useSaveToast();
  useSetHeader(
    {
      title: 'Create Team Member',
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

  const {
    firstName,
    lastName,
    userName,
    email,
    setFirstName,
    setLastName,
    setUserName,
    setEmail,
    loading,
    error,
    generateError,
    submit,
    success,
  } = useCreateTeamMember();

  useSuccess(success, () => {
    if (!success) return;

    saveToast(`Member Saved`);
    navigation.goBack();
  });

  useErrorMessage({error, generateMessage: generateError});

  return (
    <View style={[STYLES.page, STYLES.ph30]}>
      <View style={[STYLES.center, {marginTop: 30}]}>
        <UserPhoto size={2} />
        <Text
          style={[
            STYLES.fs1,
            STYLES.textCenter,
            STYLES.colorSecondary,
            {marginTop: 15},
          ]}>
          You can manually enter in a Team Members information if they have not
          yet created a Pakapala account. When they are ready to claim their
          account they can register with the provided username or email.
        </Text>
      </View>

      <View style={[STYLES.flex]}>
        <TextInp
          placeHolder="First Name"
          text={firstName}
          setText={setFirstName}
        />
        <TextInp
          placeHolder="Last Name"
          text={lastName}
          setText={setLastName}
        />
        <TextInp placeHolder="Email" text={email} setText={setEmail} />
        <TextInp
          placeHolder="Stage Name"
          text={userName}
          setText={setUserName}
        />
        {/* <OptionInput
      placeHolder="Service Type"
      options={allServiceTypes.map(val => ({
        key: val,
        value: val,
        text: capitalizeWords(val),
      }))}
      value={serviceType}
      setValue={val => setServiceType(val as ServiceType)}
    /> */}
      </View>

      <View style={[STYLES.center]}>
        <BorderButton loading={loading} text="Create Member" onPress={submit} />
      </View>
    </View>
  );
};
