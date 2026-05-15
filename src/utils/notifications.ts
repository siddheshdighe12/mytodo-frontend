import * as Notifications from "expo-notifications";

import * as Device from "expo-device";

import { Platform } from "react-native";

export async function registerForPushNotificationsAsync() {

  if (Device.isDevice) {

    const {
      status: existingStatus,
    } = await Notifications.getPermissionsAsync();

    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {

      const {
        status,
      } = await Notifications.requestPermissionsAsync();

      finalStatus = status;
    }

    if (finalStatus !== "granted") {

      alert("Permission not granted");

      return;
    }
  }

  if (Platform.OS === "android") {

    Notifications.setNotificationChannelAsync(
      "default",
      {
        name: "default",

        importance:
          Notifications.AndroidImportance.MAX,

        vibrationPattern: [0, 250, 250, 250],

        lightColor: "#5B67F1",
      }
    );
  }
}

// SCHEDULE NOTIFICATION
export async function scheduleTaskNotification(
  title: string,
  body: string,
  dueDate: Date
) {

  await Notifications.scheduleNotificationAsync({

    content: {
      title,
      body,
      sound: true,
    },

    trigger: {
      date: dueDate,
    } as Notifications.DateTriggerInput,
  });
}