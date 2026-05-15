import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";

import { useLocalSearchParams } from "expo-router";

import { router } from "expo-router";

import { useState } from "react";

import API from "../src/services/api";

import DateTimePicker from "@react-native-community/datetimepicker";

import { Ionicons } from "@expo/vector-icons";

export default function EditTaskScreen() {

  const params = useLocalSearchParams();

  const [title, setTitle] =
    useState(params.title as string);

  const [description, setDescription] =
    useState(params.description as string);

  const [priority, setPriority] =
    useState(params.priority as string);

  const [dueDate, setDueDate] =
    useState(
      params.dueDate
        ? new Date(params.dueDate as string)
        : new Date()
    );

  const [showDatePicker, setShowDatePicker] =
    useState(false);

  // UPDATE TASK
  const handleUpdateTask = async () => {

    if (!title) {

      Alert.alert(
        "Error",
        "Task title required"
      );

      return;
    }

    try {

      await API.put(
        `/tasks/${params.id}`,
        {
          title,
          description,
          priority,
          dueDate,
        }
      );

      Alert.alert(
        "Success",
        "Task updated successfully"
      );

      router.back();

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
            Edit Task
          </Text>

          <Text style={styles.subtitle}>
            Update your task details
          </Text>

        </View>

        {/* TITLE */}
        <Text style={styles.label}>
          Task Title
        </Text>

        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="Task title"
        />

        {/* DESCRIPTION */}
        <Text style={styles.label}>
          Description
        </Text>

        <TextInput
          style={styles.descriptionInput}
          value={description}
          onChangeText={setDescription}
          placeholder="Description"
          multiline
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

        {/* UPDATE BUTTON */}
        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleUpdateTask}
        >

          <Ionicons
            name="create-outline"
            size={22}
            color="#fff"
          />

          <Text style={styles.saveButtonText}>
            Update Task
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
  },

  dateText: {
    marginLeft: 12,
    fontSize: 15,
    color: "#333",
    fontWeight: "500",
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