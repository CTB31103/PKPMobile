import {View} from 'react-native';
import {TextInp} from '../inputs';
import {
  useAccountInfo,
  useErrorMessage,
  useSetHeader,
  useSuccess,
  useToast,
} from '../../hooks';
import {STYLES, ScreenHeight} from '../../Styles';
import {UserPhoto} from '../UserPhoto';
import {TitleHeader} from '../separators/TitleHeader';
import React, {useEffect} from 'react';
import {useUser} from '../../providers';
import {IMember, UserKind} from '../../interfaces';
import {Collapsable} from '../Collapsable';
import {stringify} from '../../utils';
import {AccountInfoProps} from '../../navigation';

type NavigationProp = AccountInfoProps['navigation'];

type AccountInfoFormProps = {
  navigation: NavigationProp;
  dontShowWarning?: boolean;
};

export const AccountInfoForm = ({navigation}: AccountInfoFormProps) => {
  const {user} = useUser();
  const {
    email,
    setEmail,
    userName,
    setUserName,
    firstName,
    setFirstName,
    lastName,
    setLastName,
    dob,
    setDob,
    phone,
    setPhone,
    mainAddress,
    billingAddress,
    error,
    success,
    submit,
  } = useAccountInfo();
  const {successMessage} = useToast();

  const isMember = user?.userKind === UserKind.Member;
  const member = user as IMember;

  const isAddressEdited =
    isMember &&
    stringify({
      country: mainAddress.country,
      state: mainAddress.state,
      city: mainAddress.city,
      street: mainAddress.street,
      zip: mainAddress.zip,
    }) !==
      stringify({
        country: member.address.country,
        state: member.address.state,
        city: member.address.city,
        street: member.address.street,
        zip: member.address.zip,
      });

  const isBillingEdited =
    isMember &&
    (stringify({
      country: billingAddress.country,
      state: billingAddress.state,
      city: billingAddress.city,
      street: billingAddress.street,
      zip: billingAddress.zip,
    }) !==
      stringify({
        country: member.billingAddress?.country ?? billingAddress.country,
        state: member.billingAddress?.state ?? billingAddress.state,
        city: member.billingAddress?.city ?? billingAddress.city,
        street: member.billingAddress?.street ?? billingAddress.street,
        zip: member.billingAddress?.zip ?? billingAddress.zip,
      }) ||
      (billingAddress.isValid() && member.billingAddress === undefined));

  const isBasicEdited =
    stringify({
      email,
      userName,
      firstName,
      lastName,
    }) !==
    stringify({
      email: user?.email,
      userName: user?.userName,
      firstName: user?.firstName,
      lastName: user?.lastName,
    });

  const isEdited =
    isBasicEdited || (isMember && (isAddressEdited || isBillingEdited));

  const saveColor = isEdited ? 'secondary' : 'secondary-opaque';

  const savedToast = () => {
    successMessage({
      title: 'Saved',
      props: {
        icon: {
          name: 'save',
          hidden: false,
        },
      },
    });
  };

  useSetHeader(
    {
      title: 'Account Info',
      icon1: {
        name: 'left',
        hidden: false,
        onPress: () => {
          if (isEdited) return navigation.navigate('AccountInfoModal');
          navigation.goBack();
        },
      },
      icon4: {
        name: 'save',
        inactiveColor: saveColor,
        hidden: false,
        onPress: () => {
          if (!isEdited) return;
          submit();
        },
      },
    },
    [isEdited],
  );

  useErrorMessage({
    error,
    generateMessage: key => {
      if (key === 'email') return 'Missing Email';
      if (key === 'userName') return 'Missing UserName';
      if (key === 'firstName') return 'Missing FirstName';
      if (key === 'lastName') return 'Missing LastName';
      if (key === 'dob') return 'Missing D.O.B';
      if (key === 'phone') return 'Missing Phone';

      if (key === 'mainCountry') return 'Missing Main Country';
      if (key === 'mainState') return 'Missing Main State';
      if (key === 'mainCity') return 'Missing Main City';
      if (key === 'mainStreet') return 'Missing Main Street';
      if (key === 'mainZip') return 'Missing Main Zip';

      if (key === 'billingCountry') return 'Missing Billing Country';
      if (key === 'billingState') return 'Missing Billing State';
      if (key === 'billingCity') return 'Missing Billing City';
      if (key === 'billingStreet') return 'Missing Billing Street';
      if (key === 'billingZip') return 'Missing Billing Zip';

      if (key === 'user') return 'Must Be Signed In to Access';
      if (key === 'socket') return 'Connection Error';

      return '';
    },
  });

  useSuccess(success, () => {
    if (!success) return;
    savedToast();
  });

  useEffect(() => {
    console.log(`Info Edited: ${isEdited}`);
    console.log(`Address Edited: ${isAddressEdited}`);
    console.log(`Billing Edited: ${isBillingEdited}`);
    console.log(`Basic Edited: ${isBasicEdited}`);

    console.log(``);
  }, [isEdited]);

  return (
    <View>
      <View style={[STYLES.center, STYLES.mv15]}>
        <UserPhoto size={2} />
      </View>

      <TitleHeader center title="Contact Info" />

      <TextInp
        disableCapLock
        placeHolder="Email"
        text={email}
        setText={setEmail}
      />
      <TextInp
        disableCapLock
        placeHolder="User Name"
        text={userName}
        setText={setUserName}
      />
      <TextInp
        placeHolder="First Name"
        text={firstName}
        setText={setFirstName}
      />
      <TextInp placeHolder="Last Name" text={lastName} setText={setLastName} />

      <Collapsable open={isMember}>
        <TextInp placeHolder="D.O.B" text={dob} setText={setDob} />
        <TextInp placeHolder="Phone" text={phone} setText={setPhone} />

        <TitleHeader center title="Main Address" />

        <TextInp
          placeHolder="Country"
          text={mainAddress.country}
          setText={mainAddress.setCountry}
        />
        <TextInp
          placeHolder="State"
          text={mainAddress.state}
          setText={mainAddress.setState}
        />
        <TextInp
          placeHolder="City"
          text={mainAddress.city}
          setText={mainAddress.setCity}
        />
        <TextInp
          placeHolder="Street"
          text={mainAddress.street}
          setText={mainAddress.setStreet}
        />
        <TextInp
          placeHolder="Zip"
          text={mainAddress.zip}
          setText={mainAddress.setZip}
        />

        <TitleHeader center title="Billing Address" />

        <TextInp
          placeHolder="Country"
          text={billingAddress.country}
          setText={billingAddress.setCountry}
        />
        <TextInp
          placeHolder="State"
          text={billingAddress.state}
          setText={billingAddress.setState}
        />
        <TextInp
          placeHolder="City"
          text={billingAddress.city}
          setText={billingAddress.setCity}
        />
        <TextInp
          placeHolder="Street"
          text={billingAddress.street}
          setText={billingAddress.setStreet}
        />
        <TextInp
          placeHolder="Zip"
          text={billingAddress.zip}
          setText={billingAddress.setZip}
        />
        <View
          style={[
            {
              height: ScreenHeight / 16,
            },
          ]}
        />
      </Collapsable>
    </View>
  );
};
