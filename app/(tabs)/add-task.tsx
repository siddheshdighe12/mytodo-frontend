import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  Switch,
} from "react-native";

import { useState } from "react";

import { router } from "expo-router";

import API from "../../src/services/api";

import DateTimePicker from "@react-native-community/datetimepicker";

import { Ionicons } from "@expo/vector-icons";

import {
  scheduleTaskNotification,
} from "../../src/utils/notifications";

export default function AddTaskScreen() {

  const [title, setTitle] = useState("");

  const [description, setDescription] =
    useState("");

  const [priority, setPriority] =
    useState("High");

  const [dueDate, setDueDate] =
    useState(new Date());

  const [showDatePicker, setShowDatePicker] =
    useState(false);

  // NOTIFICATION TOGGLE
  const [enableReminder, setEnableReminder] =
    useState(true);

  // CREATE TASK
  const handleAddTask = async () => {

    // VALIDATION
    if (!title) {

      Alert.alert(
        "Error",
        "Task title is required"
      );

      return;
    }

    try {

      // SAVE TASK TO DATABASE
      await API.post("/tasks", {

        title,
        description,
        priority,
        dueDate,

      });

      // SCHEDULE NOTIFICATION
      if (enableReminder) {

        await scheduleTaskNotification(

          "Task Reminder 🔔",

          `Reminder for task: ${title}`,

          dueDate
        );
      }

      Alert.alert(
        "Success",
        "Task created successfully"
      );

      router.push("/(tabs)/home");

    } catch (error: any) {

      console.log(error);

      Alert.alert(
        "Error",
        error.response?.data?.message ||
        "Something went wrong"
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >

        {/* HEADER */}
        <View style={styles.header}>

          <Text style={styles.title}>
            Add New Task
          </Text>

          <Text style={styles.subtitle}>
            Create and organize your task
          </Text>

        </View>

        {/* TASK TITLE */}
        <Text style={styles.label}>
          Task Title
        </Text>

        <TextInput
          placeholder="Enter task title"
          placeholderTextColor="#999"
          style={styles.input}
          value={title}
          onChangeText={setTitle}
        />

        {/* DESCRIPTION */}
        <Text style={styles.label}>
          Description
        </Text>

        <TextInput
          placeholder="Enter task description"
          placeholderTextColor="#999"
          multiline
          numberOfLines={5}
          style={styles.descriptionInput}
          value={description}
          onChangeText={setDescription}
        />

        {/* PRIORITY */}
        <Text style={styles.label}>
          Priority
        </Text>

        <View style={styles.priorityContainer}>

          {[
            "High",
            "Medium",
            "Low",
          ].map((item) => (

            <TouchableOpacity
              key={item}

              style={[
                styles.priorityButton,

                priority === item &&
                styles.activePriority,
              ]}

              onPress={() =>
                setPriority(item)
              }
            >

              <Text
                style={[
                  styles.priorityText,

                  priority === item &&
                  styles.activePriorityText,
                ]}
              >
                {item}
              </Text>

            </TouchableOpacity>
          ))}

        </View>

        {/* DUE DATE */}
        <Text style={styles.label}>
          Due Date
        </Text>

        <TouchableOpacity
          style={styles.dateButton}
          onPress={() =>
            setShowDatePicker(true)
          }
        >

          <Ionicons
            name="calendar-outline"
            size={20}
            color="#5B67F1"
          />

          <Text style={styles.dateText}>
            {dueDate.toDateString()}
          </Text>

        </TouchableOpacity>

        {/* DATE PICKER */}
        {showDatePicker && (

          <DateTimePicker
            value={dueDate}
            mode="date"
            display="default"

            onChange={(
              event,
              selectedDate
            ) => {

              setShowDatePicker(false);

              if (selectedDate) {
                setDueDate(selectedDate);
              }
            }}
          />
        )}

        {/* REMINDER */}
        <View style={styles.reminderContainer}>

          <View style={styles.reminderLeft}>

            <Ionicons
              name="notifications-outline"
              size={24}
              color="#5B67F1"
            />

            <View style={{ marginLeft: 14 }}>

              <Text style={styles.reminderTitle}>
                Task Reminder
              </Text>

              <Text style={styles.reminderSubtitle}>
                Get notification reminder
              </Text>

            </View>

          </View>

          <Switch
            value={enableReminder}
            onValueChange={setEnableReminder}
            trackColor={{
              false: "#ccc",
              true: "#5B67F1",
            }}
          />

        </View>

        {/* SAVE BUTTON */}
        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleAddTask}
        >

          <Ionicons
            name="save-outline"
            size={22}
            color="#fff"
          />

          <Text style={styles.saveButtonText}>
            Save Task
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
    paddingHorizontal: 24,
    paddingTop: 20,
  },

  header: {
    marginBottom: 30,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#111",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: "#666",
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#222",
    marginBottom: 10,
    marginTop: 22,
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",

    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 2,
  },

  descriptionInput: {
    backgroundColor: "#fff",
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    textAlignVertical: "top",
    height: 140,

    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 2,
  },

  priorityContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  priorityButton: {
    width: "30%",
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: "#fff",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  activePriority: {
    backgroundColor: "#5B67F1",
    borderColor: "#5B67F1",
  },

  priorityText: {
    color: "#333",
    fontWeight: "600",
  },

  activePriorityText: {
    color: "#fff",
  },

  dateButton: {
    backgroundColor: "#fff",
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 18,
    flexDirection: "row",
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 2,
  },

  dateText: {
    marginLeft: 12,
    fontSize: 15,
    color: "#333",
    fontWeight: "500",
  },

  reminderContainer: {
    backgroundColor: "#fff",
    marginTop: 25,
    borderRadius: 20,
    padding: 18,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 2,
  },

  reminderLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  reminderTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111",
  },

  reminderSubtitle: {
    fontSize: 13,
    color: "#777",
    marginTop: 4,
  },

  saveButton: {
    backgroundColor: "#5B67F1",
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 40,
    marginBottom: 40,
    flexDirection: "row",
  },

  saveButtonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
    marginLeft: 10,
  },

});