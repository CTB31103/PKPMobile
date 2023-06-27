import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {SignUpErrorType} from '../../hooks';
import {STYLES} from '../../Styles';
import {Reconnect} from './Reconnect';

type SignUpErrorProps = {
  error: SignUpErrorType;
};

export function SignUpError({error}: SignUpErrorProps) {
  return (
    <View style={[STYLES.width100, STYLES.flex, STYLES.center]}>
      {error.server.length > 0 && (
        <Text style={[STYLES.fs1, STYLES.colorTeritiary]}>{error.server}</Text>
      )}
      {error.email && (
        <Text style={[STYLES.fs1, STYLES.colorTeritiary]}>Missing Email</Text>
      )}
      {error.userName && (
        <Text style={[STYLES.fs1, STYLES.colorTeritiary]}>
          Missing Username
        </Text>
      )}
      {error.firstName && (
        <Text style={[STYLES.fs1, STYLES.colorTeritiary]}>
          Missing First Name
        </Text>
      )}
      {error.lastName && (
        <Text style={[STYLES.fs1, STYLES.colorTeritiary]}>
          Missing Last Name
        </Text>
      )}
      {error.dob && (
        <Text style={[STYLES.fs1, STYLES.colorTeritiary]}>Missing DOB</Text>
      )}
      {error.phone && (
        <Text style={[STYLES.fs1, STYLES.colorTeritiary]}>
          Missing Phone Number
        </Text>
      )}
      {error.country && (
        <Text style={[STYLES.fs1, STYLES.colorTeritiary]}>Missing Country</Text>
      )}
      {error.state && (
        <Text style={[STYLES.fs1, STYLES.colorTeritiary]}>Missing State</Text>
      )}
      {error.city && (
        <Text style={[STYLES.fs1, STYLES.colorTeritiary]}>Missing City</Text>
      )}
      {error.zip && (
        <Text style={[STYLES.fs1, STYLES.colorTeritiary]}>Missing Zip</Text>
      )}
      {error.street && (
        <Text style={[STYLES.fs1, STYLES.colorTeritiary]}>Missing Street</Text>
      )}
      {error.password && (
        <Text style={[STYLES.fs1, STYLES.colorTeritiary]}>
          Missing Password
        </Text>
      )}
      {error.rePassword && (
        <Text style={[STYLES.fs1, STYLES.colorTeritiary]}>
          Missing Repeat Password
        </Text>
      )}
      {error.pwdMatch && (
        <Text style={[STYLES.fs1, STYLES.colorTeritiary]}>
          Passwords and RepeatTextPassword don't match
        </Text>
      )}
      {error.socket && <Reconnect />}
    </View>
  );
}

const styles = StyleSheet.create({});
