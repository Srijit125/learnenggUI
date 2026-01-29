import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AdminHome from "../screens/admin/AdminHome";

const Stack = createNativeStackNavigator();

const AdminNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="AdminHome"
        component={AdminHome}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default AdminNavigator;
