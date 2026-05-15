import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  ScrollView,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import {
  removeToken,
  getUser,
} from "../../src/utils/authStorage";

import {
  router,
  useFocusEffect,
} from "expo-router";

import { useState, useCallback } from "react";

import API from "../../src/services/api";

import { LinearGradient } from "expo-linear-gradient";

export default function ProfileScreen() {

  const [user, setUser] =
    useState<any>(null);

  const [tasks, setTasks] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  // LOAD DATA
  const loadData = async () => {

    try {

      const storedUser =
        await getUser();

      setUser(storedUser);

      const response =
        await API.get("/tasks");

      setTasks(response.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  useFocusEffect(
  useCallback(() => {

    loadData();

  }, [])
);

  // LOGOUT
  const handleLogout = async () => {

    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },

        {
          text: "Logout",

          onPress: async () => {

            await removeToken();

            router.replace("/login");
          },
        },
      ]
    );
  };

  // LOADER
  if (loading) {

    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator
          size="large"
          color="#6C63FF"
        />
      </View>
    );
  }

  // STATS
  const totalTasks = tasks.length;

  const completedTasks =
    tasks.filter(
      (task: any) => task.completed
    ).length;

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >

        {/* TOP CARD */}
        <LinearGradient
          colors={[
            "#6C63FF",
            "#8B5CF6",
          ]}
          style={styles.topCard}
        >

          {/* AVATAR */}
          <View style={styles.avatarContainer}>

            <View style={styles.avatar}>

              <Ionicons
                name="person"
                size={52}
                color="#6C63FF"
              />

            </View>

          </View>

          {/* USER NAME */}
          <Text style={styles.name}>

            {user?.name || "User"}

          </Text>

          {/* EMAIL */}
          <Text style={styles.email}>

            {user?.email || "No Email"}

          </Text>

        </LinearGradient>

        {/* STATS */}
        <View style={styles.statsWrapper}>

          {/* TOTAL */}
          <View style={styles.statCard}>

            <View
              style={[
                styles.iconBox,
                {
                  backgroundColor:
                    "#EEF2FF",
                },
              ]}
            >

              <Ionicons
                name="document-text"
                size={26}
                color="#6C63FF"
              />

            </View>

            <Text style={styles.statNumber}>
              {totalTasks}
            </Text>

            <Text style={styles.statLabel}>
              Total Tasks
            </Text>

          </View>

          {/* COMPLETED */}
          <View style={styles.statCard}>

            <View
              style={[
                styles.iconBox,
                {
                  backgroundColor:
                    "#DCFCE7",
                },
              ]}
            >

              <Ionicons
                name="checkmark-done"
                size={26}
                color="#10B981"
              />

            </View>

            <Text style={styles.statNumber}>
              {completedTasks}
            </Text>

            <Text style={styles.statLabel}>
              Completed
            </Text>

          </View>

        </View>

        {/* ACCOUNT SECTION */}
        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Account Information
          </Text>

          {/* NAME */}
          <View style={styles.infoCard}>

            <View style={styles.infoLeft}>

              <View style={styles.smallIcon}>

                <Ionicons
                  name="person-outline"
                  size={20}
                  color="#6C63FF"
                />

              </View>

              <View>

                <Text style={styles.infoLabel}>
                  Full Name
                </Text>

                <Text style={styles.infoValue}>
                  {user?.name}
                </Text>

              </View>

            </View>

          </View>

          {/* EMAIL */}
          <View style={styles.infoCard}>

            <View style={styles.infoLeft}>

              <View style={styles.smallIcon}>

                <Ionicons
                  name="mail-outline"
                  size={20}
                  color="#6C63FF"
                />

              </View>

              <View>

                <Text style={styles.infoLabel}>
                  Email Address
                </Text>

                <Text style={styles.infoValue}>
                  {user?.email}
                </Text>

              </View>

            </View>

          </View>

        </View>

        {/* LOGOUT BUTTON */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >

          <Ionicons
            name="log-out-outline"
            size={22}
            color="#fff"
          />

          <Text style={styles.logoutText}>
            Logout
          </Text>

        </TouchableOpacity>

      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },

  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  topCard: {
    paddingTop: 70,
    paddingBottom: 40,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    alignItems: "center",
  },

  avatarContainer: {
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 5,
    },

    elevation: 6,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },

  name: {
    marginTop: 20,
    fontSize: 30,
    fontWeight: "bold",
    color: "#fff",
  },

  email: {
    marginTop: 8,
    fontSize: 15,
    color: "#EDE9FE",
  },

  statsWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: -35,
  },

  statCard: {
    backgroundColor: "#fff",
    width: "48%",
    borderRadius: 28,
    paddingVertical: 26,
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 5,
    },

    elevation: 4,
  },

  iconBox: {
    width: 58,
    height: 58,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },

  statNumber: {
    marginTop: 16,
    fontSize: 32,
    fontWeight: "bold",
    color: "#111",
  },

  statLabel: {
    marginTop: 8,
    fontSize: 14,
    color: "#666",
  },

  section: {
    paddingHorizontal: 20,
    marginTop: 35,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111",
    marginBottom: 20,
  },

  infoCard: {
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 20,
    marginBottom: 18,

    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 3,
  },

  infoLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  smallIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },

  infoLabel: {
    fontSize: 13,
    color: "#777",
    marginBottom: 5,
  },

  infoValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111",
  },

  logoutButton: {
    backgroundColor: "#111827",
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 40,
    borderRadius: 22,
    paddingVertical: 18,

    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 10,
  },

});