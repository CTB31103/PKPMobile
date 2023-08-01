import {useEffect} from 'react';

export const useInit = (callback: () => void, cleanUp?: () => void) => {
  useEffect(() => {
    callback();

    if (cleanUp)
      return () => {
        cleanUp();
      };
  }, []);
};
