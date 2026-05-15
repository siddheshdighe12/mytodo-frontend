import { Tabs } from "expo-router";

import { Ionicons } from "@expo/vector-icons";

export default function TabsLayout() {

  return (

    <Tabs

      screenOptions={{

        headerShown: false,

        tabBarStyle: {
          height: 70,
          paddingBottom: 10,
          paddingTop: 10,
          borderTopWidth: 0,
          elevation: 10,
          backgroundColor: "#fff",
        },

        tabBarActiveTintColor: "#5B67F1",

        tabBarInactiveTintColor: "#999",
      }}
    >

      {/* HOME */}
      <Tabs.Screen
        name="home"

        options={{
          title: "Home",

          tabBarIcon: ({ color, size }) => (

            <Ionicons
              name="home"
              color={color}
              size={size}
            />
          ),
        }}
      />

      {/* ADD TASK */}
      <Tabs.Screen
        name="add-task"

        options={{
          title: "Add Task",

          tabBarIcon: ({ color, size }) => (

            <Ionicons
              name="add-circle"
              color={color}
              size={size}
            />
          ),
        }}
      />

      {/* PROFILE */}
      <Tabs.Screen
        name="profile"

        options={{
          title: "Profile",

          tabBarIcon: ({ color, size }) => (

            <Ionicons
              name="person"
              color={color}
              size={size}
            />
          ),
        }}
      />

    </Tabs>
  );
}