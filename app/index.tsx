import {
  View,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

import { useEffect } from "react";

import { router } from "expo-router";

import { getToken } from "../src/utils/authStorage";

export default function Index() {

  useEffect(() => {

    checkLogin();

  }, []);

  const checkLogin = async () => {

    const token = await getToken();

    // IF TOKEN EXISTS
    if (token) {

     router.replace("/(tabs)/home");

    } else {

      router.replace("/login");
    }
  };

  return (
    <View style={styles.container}>
      <ActivityIndicator
        size="large"
        color="#5B67F1"
      />
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F7FB",
  },

});