export enum EmitterEvents {
  CreateEventVenueModalClose = 'CreateEventVenueModalClose',
  CreateEventServiceModalClose = 'CreateEventServiceModalClose',
}

type EventEmitterType = {
  _events: {
    [key: string]: ((data?: any) => void)[];
  };
  dispatch: (e: EmitterEvents, data?: any) => void;
  subscribe: (e: EmitterEvents, data: any) => void;
  unsubscribe: (e: EmitterEvents) => void;
};

export const EventEmitter: EventEmitterType = {
  _events: {},
  dispatch(event: EmitterEvents, data?: any) {
    if (!this._events[event]) return;
    this._events[event].forEach(callback => callback(data));
  },
  subscribe(event: EmitterEvents, callback: (data?: any) => any) {
    if (!this._events[event]) this._events[event] = [];
    this._events[event].push(callback);
  },
  unsubscribe(event: EmitterEvents) {
    if (!this._events[event]) return;
    delete this._events[event];
  },
};
