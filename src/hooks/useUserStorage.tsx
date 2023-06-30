import AsyncStorage from '@react-native-async-storage/async-storage';

export const useUserStorage = () => {
  const getUserId = async () => {
    let userId = await AsyncStorage.getItem('userId');
    return userId ?? undefined;
  };
  const setUserId = async (userId: string) => {
    await AsyncStorage.setItem('userId', userId);
  };
  const removeUserId = async () => {
    await AsyncStorage.removeItem('userId');
  };

  return {
    getUserId,
    setUserId,
    removeUserId,
  };
};
