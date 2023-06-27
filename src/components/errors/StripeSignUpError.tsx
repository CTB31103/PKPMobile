import {View, Text} from 'react-native';
import React from 'react';
import {StripeSignUpErrorType} from '../../hooks';
import {AuthError} from './AuthError';
import {Reconnect} from './Reconnect';
import {STYLES} from '../../Styles';

type StripeSignUpErrorProps = {
  error: StripeSignUpErrorType;
};

export const StripeSignUpError = ({error}: StripeSignUpErrorProps) => {
  return (
    <View style={[STYLES.center]}>
      {error.server.length > 0 && (
        <Text style={[STYLES.fs1, STYLES.textCenter, STYLES.colorTeritiary]}>
          {error.server}
        </Text>
      )}
      {error.buisnessType && (
        <Text style={[STYLES.fs1, STYLES.textCenter, STYLES.colorTeritiary]}>
          Missing Buisness Type
        </Text>
      )}
      {error.email && (
        <Text style={[STYLES.fs1, STYLES.textCenter, STYLES.colorTeritiary]}>
          Missing Buisness Email
        </Text>
      )}
      {error.phone && (
        <Text style={[STYLES.fs1, STYLES.textCenter, STYLES.colorTeritiary]}>
          Missing Buisness Phone Number
        </Text>
      )}
      {error.ein && (
        <Text style={[STYLES.fs1, STYLES.textCenter, STYLES.colorTeritiary]}>
          Missing Federal Tax Id
        </Text>
      )}
      {error.ssn && (
        <Text style={[STYLES.fs1, STYLES.textCenter, STYLES.colorTeritiary]}>
          Missing Last 4 of SSN
        </Text>
      )}
      {error.name && (
        <Text style={[STYLES.fs1, STYLES.textCenter, STYLES.colorTeritiary]}>
          Missing Buisness Name
        </Text>
      )}
      {error.url && (
        <Text style={[STYLES.fs1, STYLES.textCenter, STYLES.colorTeritiary]}>
          Missing Buisness Website
        </Text>
      )}
      {error.country && (
        <Text style={[STYLES.fs1, STYLES.textCenter, STYLES.colorTeritiary]}>
          Missing Buisness Country
        </Text>
      )}
      {error.state && (
        <Text style={[STYLES.fs1, STYLES.textCenter, STYLES.colorTeritiary]}>
          Missing Buisness State
        </Text>
      )}
      {error.city && (
        <Text style={[STYLES.fs1, STYLES.textCenter, STYLES.colorTeritiary]}>
          Missing Buisness City
        </Text>
      )}
      {error.zip && (
        <Text style={[STYLES.fs1, STYLES.textCenter, STYLES.colorTeritiary]}>
          Missing Buisness Zip
        </Text>
      )}
      {error.street && (
        <Text style={[STYLES.fs1, STYLES.textCenter, STYLES.colorTeritiary]}>
          Missing Buisness Street
        </Text>
      )}
      {error.user && <AuthError />}
      {error.socket && <Reconnect />}
    </View>
  );
};
