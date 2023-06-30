import {useEffect} from 'react';
import {useToast} from './useToast';
import {stringify} from '../utils';

type UseErrorMessageProps<T> = {
  error: T;
  generateMessage: (key: keyof T) => string;
};

export function useErrorMessage<T>({
  error,
  generateMessage,
}: UseErrorMessageProps<T>) {
  const {errorMessage, hide} = useToast();

  useEffect(() => {
    hide();
    displayError();
  }, [error]);

  const displayError = () => {
    for (let key in error) {
      let value = error[key as keyof T];
      const isString = typeof value === 'string';

      if (isString && (value as string).length === 0) continue;

      if (typeof value === 'boolean' && value === false) continue;

      let message = isString ? (value as string) : generateMessage(key);

      errorMessage({
        title: 'Error',
        subTitle: message,
      });

      return;
    }
    console.log();
  };
}
