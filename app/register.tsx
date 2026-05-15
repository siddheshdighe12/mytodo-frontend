import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from "react-native";

import { router } from "expo-router";

import { useState } from "react";

import API from "../src/services/api";

export default function RegisterScreen() {

  // STATES
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // REGISTER FUNCTION
  const handleRegister = async () => {

    // VALIDATION
    if (!name || !email || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {

      const response = await API.post(
        "/auth/register",
        {
          name,
          email,
          password,
        }
      );

      Alert.alert(
        "Success",
        response.data.message
      );

      // GO TO LOGIN SCREEN
      router.push("/login");

    } catch (error: any) {

      Alert.alert(
        "Error",
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>

      {/* Top */}
      <View style={styles.topSection}>
        <Text style={styles.title}>Create Account</Text>

        <Text style={styles.subtitle}>
          Register to start managing your tasks
        </Text>
      </View>

      {/* Form */}
      <View>

        {/* NAME */}
        <Text style={styles.label}>Full Name</Text>

        <TextInput
          placeholder="Enter your full name"
          placeholderTextColor="#999"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />

        {/* EMAIL */}
        <Text style={styles.label}>Email</Text>

        <TextInput
          placeholder="Enter your email"
          placeholderTextColor="#999"
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        {/* PASSWORD */}
        <Text style={styles.label}>Password</Text>

        <TextInput
          placeholder="Enter your password"
          placeholderTextColor="#999"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        {/* REGISTER BUTTON */}
        <TouchableOpacity
          style={styles.registerButton}
          onPress={handleRegister}
        >
          <Text style={styles.registerButtonText}>
            Register
          </Text>
        </TouchableOpacity>

        {/* LOGIN LINK */}
        <TouchableOpacity
          onPress={() => router.push("/login")}
        >
          <Text style={styles.loginText}>
            Already have an account? Login
          </Text>
        </TouchableOpacity>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
    paddingHorizontal: 24,
    justifyContent: "center",
  },

  topSection: {
    marginBottom: 40,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#111",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: "#666",
    lineHeight: 22,
  },

  label: {
    fontSize: 15,
    color: "#333",
    marginBottom: 8,
    marginTop: 15,
    fontWeight: "600",
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  registerButton: {
    backgroundColor: "#5B67F1",
    paddingVertical: 18,
    borderRadius: 14,
    marginTop: 30,
    alignItems: "center",
  },

  registerButtonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },

  loginText: {
    textAlign: "center",
    marginTop: 22,
    color: "#5B67F1",
    fontSize: 15,
    fontWeight: "600",
  },
});