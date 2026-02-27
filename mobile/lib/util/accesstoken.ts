import AsyncStorage from "@react-native-async-storage/async-storage";

export const getAccessToken = async () => {
  const data = await AsyncStorage.getItem("data");
  return data ? JSON.parse(data) : null;
};
