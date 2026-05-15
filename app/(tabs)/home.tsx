import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  TextInput,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

import { Ionicons } from "@expo/vector-icons";

import { router, useFocusEffect } from "expo-router";

import { useCallback, useState } from "react";

import API from "../../src/services/api";

import { removeToken } from "../../src/utils/authStorage";

export default function HomeScreen() {

  const [tasks, setTasks] = useState([]);

  const [loading, setLoading] =
    useState(true);

  // SEARCH + FILTER
  const [searchQuery, setSearchQuery] =
    useState("");

  const [activeFilter, setActiveFilter] =
    useState("All");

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

  // FETCH TASKS
  const fetchTasks = async () => {

    try {

      const response = await API.get(
        "/tasks"
      );

      setTasks(response.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  // REFRESH
  useFocusEffect(
    useCallback(() => {

      fetchTasks();

    }, [])
  );

  // TOTAL TASKS
  const totalTasks = tasks.length;

  // COMPLETED TASKS
  const completedTasks = tasks.filter(
    (task: any) => task.completed
  ).length;

  // FILTERED TASKS
  const filteredTasks = tasks.filter(
    (task: any) => {

      const matchesSearch =

        task.title
          ?.toLowerCase()
          .includes(
            searchQuery.toLowerCase()
          )

        ||

        task.description
          ?.toLowerCase()
          .includes(
            searchQuery.toLowerCase()
          );

      // FILTERS
      if (activeFilter === "Completed") {
        return matchesSearch &&
          task.completed;
      }

      if (activeFilter === "Pending") {
        return matchesSearch &&
          !task.completed;
      }

      if (activeFilter === "High") {
        return matchesSearch &&
          task.priority === "High";
      }

      if (activeFilter === "Medium") {
        return matchesSearch &&
          task.priority === "Medium";
      }

      if (activeFilter === "Low") {
        return matchesSearch &&
          task.priority === "Low";
      }

      return matchesSearch;
    }
  );

  // TOGGLE COMPLETE
  const toggleTask = async (
    id: string
  ) => {

    try {

      await API.put(`/tasks/${id}`, {
        toggleComplete: true,
      });

      fetchTasks();

    } catch (error) {

      console.log(error);
    }
  };

  // DELETE TASK
  const deleteTask = async (
    id: string
  ) => {

    Alert.alert(
      "Delete Task",
      "Are you sure you want to delete this task?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },

        {
          text: "Delete",
          style: "destructive",

          onPress: async () => {

            try {

              await API.delete(
                `/tasks/${id}`
              );

              fetchTasks();

            } catch (error) {

              console.log(error);
            }
          },
        },
      ]
    );
  };

  // DUE DATE FORMAT
  const formatDate = (
    dueDate: string
  ) => {

    if (!dueDate) {
      return "No due date";
    }

    const today = new Date();

    const taskDate = new Date(dueDate);

    const diffTime =
      taskDate.getTime() -
      today.getTime();

    const diffDays = Math.ceil(
      diffTime /
      (1000 * 60 * 60 * 24)
    );

    if (diffDays === 0) {
      return "Today";
    }

    if (diffDays === 1) {
      return "Tomorrow";
    }

    if (diffDays < 0) {
      return "Overdue";
    }

    return taskDate.toDateString();
  };

  // LOADER
  if (loading) {

    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator
          size="large"
          color="#5B67F1"
        />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >

        {/* HEADER */}
        <View style={styles.header}>

          <View>

            

            <Text style={styles.headerTitle}>
              My Tasks
            </Text>

          </View>

          {/* LOGOUT */}
          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => router.push("/profile")}
          >
            <Ionicons
              name="log-out-outline"
              size={24}
              color="#111"
            />
          </TouchableOpacity>

        </View>

        {/* STATS */}
        <View style={styles.statsContainer}>

          {/* TOTAL */}
          <LinearGradient
            colors={[
              "#6C63FF",
              "#5B67F1",
            ]}
            style={styles.statCard}
          >

            <Ionicons
              name="list"
              size={28}
              color="#fff"
            />

            <Text style={styles.statNumber}>
              {totalTasks}
            </Text>

            <Text style={styles.statText}>
              Total Tasks
            </Text>

          </LinearGradient>

          {/* COMPLETED */}
          <LinearGradient
            colors={[
              "#34D399",
              "#10B981",
            ]}
            style={styles.statCard}
          >

            <Ionicons
              name="checkmark-done"
              size={28}
              color="#fff"
            />

            <Text style={styles.statNumber}>
              {completedTasks}
            </Text>

            <Text style={styles.statText}>
              Completed
            </Text>

          </LinearGradient>

        </View>

        {/* SEARCH */}
        <View style={styles.searchContainer}>

          <Ionicons
            name="search"
            size={20}
            color="#888"
          />

          <TextInput
            placeholder="Search tasks..."
            placeholderTextColor="#888"
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />

        </View>

        {/* FILTERS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={
            false
          }
          style={styles.filterContainer}
        >

          {[
            "All",
            "Completed",
            "Pending",
            "High",
            "Medium",
            "Low",
          ].map((filter) => (

            <TouchableOpacity
              key={filter}

              style={[
                styles.filterChip,

                activeFilter ===
                  filter &&
                  styles.activeFilterChip,
              ]}

              onPress={() =>
                setActiveFilter(filter)
              }
            >

              <Text
                style={[
                  styles.filterText,

                  activeFilter ===
                    filter &&
                    styles.activeFilterText,
                ]}
              >
                {filter}
              </Text>

            </TouchableOpacity>
          ))}

        </ScrollView>

        {/* SECTION */}
        <View style={styles.sectionHeader}>

          <Text style={styles.sectionTitle}>
            Your Tasks
          </Text>

          <Text style={styles.taskCount}>
            {filteredTasks.length} Tasks
          </Text>

        </View>

        {/* EMPTY */}
        {filteredTasks.length === 0 && (

          <View style={styles.emptyContainer}>

            <Ionicons
              name="document-text-outline"
              size={80}
              color="#C7C7C7"
            />

            <Text style={styles.emptyTitle}>
              No Tasks Found
            </Text>

            <Text style={styles.emptySubtitle}>
              Try changing filters or
              add new tasks
            </Text>

          </View>
        )}

        {/* TASK LIST */}
        {filteredTasks.map(
          (task: any) => (

            <TouchableOpacity
              key={task._id}
              style={styles.taskCard}

              onPress={() =>
                router.push({
                  pathname: "/edit-task",

                  params: {
                    id: task._id,
                    title: task.title,
                    description:
                      task.description,

                    priority:
                      task.priority,

                    dueDate:
                      task.dueDate,
                  },
                })
              }
            >

              {/* TOP */}
              <View
                style={styles.taskTopRow}
              >

                <View
                  style={{ width: "85%" }}
                >

                  <Text
                    style={[
                      styles.taskTitle,

                      task.completed && {
                        textDecorationLine:
                          "line-through",

                        color: "#999",
                      },
                    ]}
                  >
                    {task.title}
                  </Text>

                  {/* DESCRIPTION */}
                  {task.description ? (

                    <Text
                      style={
                        styles.description
                      }
                    >
                      {task.description}
                    </Text>

                  ) : null}

                  {/* DUE DATE */}
                  <View
                    style={styles.dateRow}
                  >

                    <Ionicons
                      name="calendar-outline"
                      size={16}
                      color="#777"
                    />

                    <Text
                      style={[
                        styles.dateTextCard,

                        formatDate(
                          task.dueDate
                        ) ===
                          "Overdue" && {
                          color: "#EF4444",
                          fontWeight: "700",
                        },
                      ]}
                    >

                      {formatDate(
                        task.dueDate
                      )}

                    </Text>

                  </View>

                </View>

                {/* DELETE */}
                <TouchableOpacity
                  onPress={() =>
                    deleteTask(task._id)
                  }
                >
                  <Ionicons
                    name="trash-outline"
                    size={22}
                    color="#EF4444"
                  />
                </TouchableOpacity>

              </View>

              {/* BOTTOM */}
              <View style={styles.bottomRow}>

                {/* PRIORITY */}
                <View
                  style={[
                    styles.priorityBadge,

                    task.priority ===
                      "High" && {
                      backgroundColor:
                        "#FEE2E2",
                    },

                    task.priority ===
                      "Medium" && {
                      backgroundColor:
                        "#FEF3C7",
                    },

                    task.priority ===
                      "Low" && {
                      backgroundColor:
                        "#DCFCE7",
                    },
                  ]}
                >

                  <Text
                    style={styles.badgeText}
                  >
                    {task.priority}
                  </Text>

                </View>

                {/* COMPLETE */}
                <TouchableOpacity
                  style={[
                    styles.completeButton,

                    task.completed &&
                      styles.completedButton,
                  ]}
                  onPress={() =>
                    toggleTask(task._id)
                  }
                >

                  <Text
                    style={
                      styles.completeButtonText
                    }
                  >
                    {task.completed
                      ? "Completed"
                      : "Mark Done"}
                  </Text>

                </TouchableOpacity>

              </View>

            </TouchableOpacity>
          )
        )}

      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F7FB",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },

  

  headerTitle: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#111",
  },

  profileButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 3,
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },

  statCard: {
    width: "48%",
    padding: 22,
    borderRadius: 24,
  },

  statNumber: {
    fontSize: 30,
    color: "#fff",
    fontWeight: "bold",
    marginTop: 15,
  },

  statText: {
    fontSize: 15,
    color: "#E0E3FF",
    marginTop: 10,
  },

  searchContainer: {
    backgroundColor: "#fff",
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 20,
    height: 58,

    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 2,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: "#111",
  },

  filterContainer: {
    marginBottom: 25,
  },

  filterChip: {
    backgroundColor: "#fff",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 14,
    marginRight: 10,
    height: 42,
    justifyContent: "center",
  },

  activeFilterChip: {
    backgroundColor: "#5B67F1",
  },

  filterText: {
    color: "#444",
    fontWeight: "600",
  },

  activeFilterText: {
    color: "#fff",
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111",
  },

  taskCount: {
    fontSize: 14,
    color: "#666",
    fontWeight: "600",
  },

  emptyContainer: {
    alignItems: "center",
    marginTop: 80,
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#444",
    marginTop: 20,
  },

  emptySubtitle: {
    fontSize: 15,
    color: "#888",
    marginTop: 10,
    textAlign: "center",
    lineHeight: 22,
    paddingHorizontal: 30,
  },

  taskCard: {
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 20,
    marginBottom: 18,

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 3,
  },

  taskTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  taskTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111",
  },

  description: {
    marginTop: 10,
    color: "#666",
    lineHeight: 22,
    fontSize: 14,
  },

  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },

  dateTextCard: {
    marginLeft: 8,
    color: "#777",
    fontSize: 13,
    fontWeight: "500",
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 24,
  },

  priorityBadge: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },

  badgeText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#333",
  },

  completeButton: {
    backgroundColor: "#5B67F1",
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 14,
  },

  completedButton: {
    backgroundColor: "#10B981",
  },

  completeButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 13,
  },

});