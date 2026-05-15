import AsyncStorage from "@react-native-async-storage/async-storage";

// SAVE TOKEN
export const saveToken = async (
  token
) => {

  await AsyncStorage.setItem(
    "token",
    token
  );
};

// GET TOKEN
export const getToken = async () => {

  return await AsyncStorage.getItem(
    "token"
  );
};

// REMOVE TOKEN
export const removeToken = async () => {

  await AsyncStorage.removeItem(
    "token"
  );

  await AsyncStorage.removeItem(
    "user"
  );
};

// SAVE USER
export const saveUser = async (
  user
) => {

  await AsyncStorage.setItem(
    "user",
    JSON.stringify(user)
  );
};

// GET USER
export const getUser = async () => {

  const user =
    await AsyncStorage.getItem(
      "user"
    );

  return user
    ? JSON.parse(user)
    : null;
};