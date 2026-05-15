import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { router } from "expo-router";

import { useState } from "react";

import API from "../src/services/api";

import {
  saveToken,
  saveUser,
} from "../src/utils/authStorage";

export default function LoginScreen() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // LOGIN FUNCTION
  const handleLogin = async () => {

    if (!email || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {

      console.log("Starting login...");

      const response = await API.post(
        "/auth/login",
        {
          email,
          password,
        }
      );

      console.log("LOGIN RESPONSE:");
      console.log(response.data);

      // SAVE TOKEN
      try {

        console.log("Saving token...");

        await saveToken(response.data.token);
        await saveUser(response.data.user);

        console.log("TOKEN SAVED SUCCESSFULLY");

      } catch (storageError) {

        console.log("TOKEN SAVE ERROR:");
        console.log(storageError);
      }

      Alert.alert(
        "Success",
        "Login successful"
      );

      console.log("Navigating to home...");

      router.replace("/(tabs)/home");

    } catch (error: any) {

      console.log("FULL LOGIN ERROR:");
      console.log(error);

      console.log("ERROR RESPONSE:");
      console.log(error.response?.data);

      Alert.alert(
        "Error",
        error.response?.data?.message ||
        error.message ||
        "Login failed"
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>

      {/* TOP */}
      <View style={styles.topSection}>

        <Text style={styles.title}>
          Welcome Back
        </Text>

        <Text style={styles.subtitle}>
          Login to continue managing tasks
        </Text>

      </View>

      {/* FORM */}
      <View>

        {/* EMAIL */}
        <Text style={styles.label}>
          Email
        </Text>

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
        <Text style={styles.label}>
          Password
        </Text>

        <TextInput
          placeholder="Enter your password"
          placeholderTextColor="#999"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        {/* LOGIN BUTTON */}
        <TouchableOpacity
          style={styles.loginButton}
          onPress={handleLogin}
        >
          <Text style={styles.loginButtonText}>
            Login
          </Text>
        </TouchableOpacity>

        {/* REGISTER */}
        <TouchableOpacity
          onPress={() => router.push("/register")}
        >
          <Text style={styles.registerText}>
            Don't have an account? Register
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

  loginButton: {
    backgroundColor: "#5B67F1",
    paddingVertical: 18,
    borderRadius: 14,
    marginTop: 30,
    alignItems: "center",
  },

  loginButtonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },

  registerText: {
    textAlign: "center",
    marginTop: 22,
    color: "#5B67F1",
    fontSize: 15,
    fontWeight: "600",
  },

});