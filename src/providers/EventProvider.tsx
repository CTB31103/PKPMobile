import {IEvent} from '../interfaces';
import {ReactNode, createContext, useContext, useState} from 'react';

type EventContextType = {
  event?: IEvent;
  setEvent: (val?: IEvent) => void;
};

type EventProviderProps = {
  children: ReactNode;
};

const EventContext = createContext<EventContextType>({
  event: undefined,
  setEvent: (val?) => {},
});
const {Provider} = EventContext;

export const useEvent = () => useContext(EventContext);

export const EventProvider = ({children}: EventProviderProps) => {
  const [event, setEvent] = useState<IEvent | undefined>(undefined);

  const value = {
    event,
    setEvent,
  };

  return <Provider value={value}>{children}</Provider>;
};
