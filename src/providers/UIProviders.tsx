import {ReactNode} from 'react';
import {AppProvider} from './AppProvider';
import {SocketProvider} from './SocketProvider';

type UIProvidersProps = {
  children: ReactNode;
};

export const UIProviders = ({children}: UIProvidersProps) => {
  return (
    <AppProvider>
      <SocketProvider>{children}</SocketProvider>
    </AppProvider>
  );
};
