import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AdminHome from "../screens/admin/AdminHome";
import CourseManager from "../screens/admin/CourseManager";
import XMLEditor from "../screens/admin/XMLEditor";
import McqReview from "../screens/admin/McqReview";

const Stack = createNativeStackNavigator();

const AdminNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="CourseManager"
        component={CourseManager}
        options={{ title:"Courses",headerShown: false }}
      />
      <Stack.Screen
        name="XMLEditor"
        component={XMLEditor}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="MCQReview"
        component={McqReview}
        options={{ headerShown: false }}
      />
      
    </Stack.Navigator>
  );
};

export default AdminNavigator;
