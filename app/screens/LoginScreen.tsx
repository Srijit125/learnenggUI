import { StyleSheet, Text, View, Button } from "react-native";
import React from "react";
import { useAuthStore } from "../store/auth.store";

const LoginScreen = () => {
  const loginAsAdmin = useAuthStore((s) => s.loginAsAdmin);
  const loginAsStudent = useAuthStore((s) => s.loginAsStudent);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Quiz System</Text>
      <View style={styles.separator}></View>
      <Button title="Login as Admin" onPress={loginAsAdmin} />
      <View style={styles.separator}></View>
      <Button title="Login as Student" onPress={loginAsStudent} />
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 26,
    textAlign: "center",
    marginBottom: 30,
  },
  separator: {
    height: 20,
  },
});
