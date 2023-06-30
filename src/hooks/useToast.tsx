import Toast, {ToastConfig} from 'react-native-toast-message';
import {
  ErrorToast,
  ErrorToastProps,
  SuccessToast,
  SuccessToastProps,
} from '../components/toasts';
type UseToastProps = {};

type ToastMessage<T> = {
  title: string;
  subTitle?: string;
  props?: T;
  onPress?: () => void;
  duration?: number;
};

export const useToast = (props?: UseToastProps) => {
  const config: ToastConfig = {
    success: props => <SuccessToast {...props} />,
    error: props => <ErrorToast {...props} />,
  };

  const successMessage = ({
    title,
    subTitle,
    props,
    onPress,
    duration,
  }: ToastMessage<SuccessToastProps>) => {
    Toast.show({
      type: 'success',
      onPress,
      text1: title,
      text2: subTitle,
      props: props,
      visibilityTime: duration,
    });
  };

  const errorMessage = ({
    title,
    subTitle,
    props,
    onPress,
    duration,
  }: ToastMessage<ErrorToastProps>) => {
    Toast.show({
      type: 'error',
      onPress,
      text1: title,
      text2: subTitle,
      props: props,
      visibilityTime: duration,
    });
  };

  const hide = () => {
    Toast.hide();
  };

  return {
    errorMessage,
    successMessage,
    config,
    hide,
  };
};
