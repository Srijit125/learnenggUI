import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import StudentHome from "../screens/student/StudentHome";

const Stack = createNativeStackNavigator();

const StudentNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="StudentHome"
        component={StudentHome}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default StudentNavigator;
