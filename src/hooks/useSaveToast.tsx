import {useToast} from './useToast';

export const useSaveToast = () => {
  const {successMessage} = useToast();

  const saved = (title: string, subTitle?: string) => {
    successMessage({
      title,
      subTitle,
      props: {
        icon: {
          hidden: false,
          name: 'save',
          inactiveColor: 'white',
          activeColor: 'white',
        },
      },
    });
  };

  return saved;
};
