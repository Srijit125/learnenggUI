import { Text, View } from "react-native";
import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import CourseManager from "../screens/admin/CourseManager";
import XMLEditor from "../screens/admin/XMLEditor";
import McqReview from "../screens/admin/McqReview";
import AdminNavigator from "./AdminNavigator";

const Drawer = createDrawerNavigator();

const AdminDrawerNavigator = () => {
  return (
    <Drawer.Navigator initialRouteName="Courses">
      <Drawer.Screen
        name="Courses"
        component={CourseManager}
        options={{ drawerLabel: "Course Manager" }}
      />
      <Drawer.Screen
        name="AdminPanel"
        component={AdminNavigator}
        options={{ drawerLabel: "AdminPanel" }}
      />
      <Drawer.Screen
        name="Analytics"
        component={() => <Text>Analytics (Coming Soon)</Text>}
      />
      
    </Drawer.Navigator>
  );
};

export default AdminDrawerNavigator;
