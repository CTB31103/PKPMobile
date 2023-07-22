import {ReactNode} from 'react';
import {UserProvider} from './UserProvider';
import {HeaderProvider} from './HeaderProvider';
import {NavigationContainer} from '@react-navigation/native';
import {COLORS, STYLES} from '../Styles';
import {SafeAreaView, StatusBar} from 'react-native';
import {useStripeFuncs, useStripeKey} from '../hooks';
import {useAppProvider} from './AppProvider';
import {EventProvider} from './EventProvider';
import {ClickOutsideProvider} from 'react-native-click-outside';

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
        <EventProvider>
          <ClickOutsideProvider>
            <NavigationContainer>
              <SafeAreaView
                style={[{flex: 0, backgroundColor: safeAreaTopColor}]}
              />
              <SafeAreaView
                style={[
                  STYLES.flex,
                  STYLES.relative,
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
          </ClickOutsideProvider>
        </EventProvider>
      </HeaderProvider>
    </UserProvider>
  );
};
