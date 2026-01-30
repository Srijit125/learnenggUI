import { Text, View } from "react-native";
import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import CourseManager from "../screens/admin/CourseManager";
import XMLEditor from "../screens/admin/XMLEditor";
import StudentHome from "../screens/student/StudentHome";
import CustomStudentDrawerContent from "../components/sidebar/CustomStudentSidebar";

const Drawer = createDrawerNavigator();

const StudentDrawerNavigator = () => {
  return (
    <Drawer.Navigator drawerContent={(props)=> <CustomStudentDrawerContent {...props}/>} initialRouteName="Courses">
      <Drawer.Screen
        name="Courses"
        component={StudentHome}
        options={{ drawerLabel: "My Courses" }}
      />
      <Drawer.Screen
        name="Quiz"
               component={() => <Text>Quiz (Coming Soon)</Text>}
      />
      <Drawer.Screen
        name="Progress"
        component={() => <Text>Progress (Coming Soon)</Text>}
      />
    </Drawer.Navigator>
  );
};

export default StudentDrawerNavigator;
