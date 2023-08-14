import {log as _log} from '../utils';

export const useLog = (logs?: boolean) => {
  const log = (msg: string, space: boolean = true) => {
    if (!logs) return;
    _log(msg, space);
  };

  return log;
};
