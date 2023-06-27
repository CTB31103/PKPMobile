import React, {createContext, useContext, useState} from 'react';
import {IconNames} from '../components/Icons/MyIcon';
import {STYLES} from '../Styles';

type HeaderProviderProps = {
  children: React.ReactNode;
};

export type HeaderIconProps = {
  name: IconNames;
  hidden: boolean;
  activeColor?: string;
  inactiveColor?: string;
  size?: number;
  onPress?: () => void;
};

export type SetHeaderProps = {
  title: string;
  showHeader?: boolean;
  subTitle?: string;
  icon1?: Partial<HeaderIconProps>;
  icon2?: Partial<HeaderIconProps>;
  icon3?: Partial<HeaderIconProps>;
  icon4?: Partial<HeaderIconProps>;
};

type HeaderContextType = {
  icon1: HeaderIconProps;
  icon2: HeaderIconProps;
  icon3: HeaderIconProps;
  icon4: HeaderIconProps;
  title: string;
  subTitle: string;
  showHeader: boolean;

  setHeader: (options?: SetHeaderProps) => void;
};

const initialValue: HeaderContextType = {
  icon1: {
    hidden: true,
    activeColor: 'primary',
    inactiveColor: 'secondary',
    name: 'left',
    size: STYLES.fs3.fontSize,
    onPress: () => {},
  },
  icon2: {
    hidden: true,
    activeColor: 'primary',
    inactiveColor: 'secondary',
    name: 'left',
    size: STYLES.fs3.fontSize,
    onPress: () => {},
  },
  icon3: {
    hidden: true,
    activeColor: 'primary',
    inactiveColor: 'secondary',
    name: 'right',
    size: STYLES.fs3.fontSize,
    onPress: () => {},
  },
  icon4: {
    hidden: true,
    activeColor: 'primary',
    inactiveColor: 'secondary',
    name: 'right',
    size: STYLES.fs3.fontSize,
    onPress: () => {},
  },
  title: 'Pakapala',
  subTitle: '',
  showHeader: true,
  setHeader: options => {},
};

const HeaderContext = createContext<HeaderContextType>(initialValue);

export const useHeader = () => {
  return useContext(HeaderContext);
};

export const HeaderProvider = ({children}: HeaderProviderProps) => {
  const [icon1, setIcon1] = useState<HeaderIconProps>(initialValue.icon1);
  const [icon2, setIcon2] = useState<HeaderIconProps>(initialValue.icon2);
  const [icon3, setIcon3] = useState<HeaderIconProps>(initialValue.icon3);
  const [icon4, setIcon4] = useState<HeaderIconProps>(initialValue.icon4);
  const [showHeader, setShowHeader] = useState<boolean>(
    initialValue.showHeader,
  );
  const [title, setTitle] = useState<string>(initialValue.title);
  const [subTitle, setSubTitle] = useState<string>(initialValue.subTitle);

  const setHeader = (options?: SetHeaderProps) => {
    setIcon1(prev => ({...prev, ...options?.icon1} ?? initialValue.icon1));
    setIcon2(prev => ({...prev, ...options?.icon2} ?? initialValue.icon2));
    setIcon3(prev => ({...prev, ...options?.icon3} ?? initialValue.icon3));
    setIcon4(prev => ({...prev, ...options?.icon4} ?? initialValue.icon4));
    setShowHeader(prev => options?.showHeader ?? prev);
    setTitle(options?.title ?? initialValue.title);
    setSubTitle(options?.subTitle ?? initialValue.subTitle);
  };

  const value: HeaderContextType = {
    icon1,
    icon2,
    icon3,
    icon4,
    showHeader,
    title,
    subTitle,
    setHeader,
  };
  return (
    <HeaderContext.Provider value={value}>{children}</HeaderContext.Provider>
  );
};
