import {ReactNode} from 'react';
import {UserProvider} from './UserProvider';
import {HeaderProvider} from './HeaderProvider';
import {NavigationContainer} from '@react-navigation/native';
import {StripeProvider} from '@stripe/stripe-react-native';
// import {SafeAreaView} from 'react-native-safe-area-context';
import {COLORS, STYLES} from '../Styles';
import {SafeAreaView, StatusBar} from 'react-native';
import {useStripeFuncs, useStripeKey} from '../hooks';
import {useAppProvider} from './AppProvider';

type OnlineProvidersProps = {
  children: ReactNode;
};

export const OnlineProviders = ({children}: OnlineProvidersProps) => {
  const {safeAreaBottomColor, safeAreaTopColor, barColor} = useAppProvider();

  const key = useStripeKey();
  useStripeFuncs(key);

  return (
    <UserProvider>
      <HeaderProvider>
        {/* <StripeProvider
          merchantIdentifier="org.reactjs.native.example.pkp-mobile"
          publishableKey={stripeKey}> */}
        <NavigationContainer>
          <SafeAreaView
            style={[{flex: 0, backgroundColor: safeAreaTopColor}]}
          />
          <SafeAreaView
            style={[
              STYLES.flex,
              STYLES.page,
              STYLES.pv30,
              {
                backgroundColor: safeAreaBottomColor,
              },
            ]}>
            <StatusBar
              animated
              barStyle={barColor}
              backgroundColor={COLORS.primary}
            />
            {children}
          </SafeAreaView>
        </NavigationContainer>
        {/* </StripeProvider> */}
      </HeaderProvider>
    </UserProvider>
  );
};
