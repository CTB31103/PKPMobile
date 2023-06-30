import {useEffect} from 'react';

export const useSuccess = (
  success: boolean,
  cb: () => void,
  dependencies?: any[],
) => {
  useEffect(
    () => {
      cb();
    },
    dependencies ? [success, ...dependencies] : [success],
  );
};
