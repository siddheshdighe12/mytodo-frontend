import { Stack } from "expo-router";
import { useEffect } from "react";

import {
  registerForPushNotificationsAsync,
} from "../src/utils/notifications";

useEffect(() => {

  registerForPushNotificationsAsync();

}, []);


export default function RootLayout() {

  return (

    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >

      {/* AUTH */}
      <Stack.Screen name="index" />
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />

      {/* TABS */}
      <Stack.Screen name="(tabs)" />

    </Stack>
  );
}