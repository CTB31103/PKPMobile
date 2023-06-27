import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {LoginErrorType} from '../../hooks';
import {STYLES} from '../../Styles';
import {Reconnect} from './Reconnect';

type LoginErrorProps = {
  error: LoginErrorType;
};

export const LoginError = ({error}: LoginErrorProps) => {
  return (
    <View style={[STYLES.center]}>
      {error.serverMsg.length > 0 && (
        <Text style={[STYLES.fs1, STYLES.textCenter, STYLES.colorTeritiary]}>
          {error.serverMsg}
        </Text>
      )}
      {error.email && (
        <Text style={[STYLES.fs1, STYLES.textCenter, STYLES.colorTeritiary]}>
          Missing Email
        </Text>
      )}
      {error.password && (
        <Text style={[STYLES.fs1, STYLES.textCenter, STYLES.colorTeritiary]}>
          Missing Password
        </Text>
      )}
      {error.socket && <Reconnect />}
    </View>
  );
};

const styles = StyleSheet.create({});
