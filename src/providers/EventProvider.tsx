import {useOnChange} from '../hooks';
import {IEvent} from '../interfaces';
import {ReactNode, createContext, useContext, useState} from 'react';

type EventContextType = {
  event?: IEvent;
  setEvent: (val?: IEvent) => void;
  eventChange: number;
  resetEventChange: () => void;
};

type EventProviderProps = {
  children: ReactNode;
};

const EventContext = createContext<EventContextType>({
  event: undefined,
  setEvent: (val?) => {},
  eventChange: 0,
  resetEventChange: () => {},
});
const {Provider} = EventContext;

export const useEvent = () => useContext(EventContext);

export const EventProvider = ({children}: EventProviderProps) => {
  const [event, setEvent, eventChange, resetEventChange] = useOnChange<
    IEvent | undefined
  >(undefined);

  const value = {
    event,
    setEvent,
    eventChange,
    resetEventChange,
  };

  return <Provider value={value}>{children}</Provider>;
};
