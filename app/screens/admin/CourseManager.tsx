import { ActivityIndicator, Alert, Button, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useEffect, useState } from "react";
import { Course } from "../../models/Course";
import { getCourseSummary, listCourses, uploadCourseXml } from "../../services/course.service";
import * as DocumentPicker from "expo-document-picker";
import { useNavigation } from "@react-navigation/native";
import XMLEditor from "./XMLEditor";

const CourseManager = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedSummary, setSelectedSummary] = useState<any | null>(null);
  const navigator = useNavigation()

  async function loadCourses() {
    try {
      setLoading(true);
      const data = await listCourses();
      setCourses(data);
    } catch (e) {
      Alert.alert("Error", "Failed to load courses");
    } finally {
      setLoading(false);
    }
  }

  async function handleUpload() {
    const result = await DocumentPicker.getDocumentAsync({
        type: ["text/xml"]
    });

    if (result.canceled) return ;

    try{
        setLoading(true)
        await uploadCourseXml(result.assets[0]);
        Alert.alert("Success", "XML Uploaded Successfully")
        await loadCourses()
    }catch(e){
        Alert.alert("Upload failed", "Could not upload XML")
    }finally{
        setLoading(false)
    }
  }

  async function viewSummary(courseId:string) {
    try{
        const summary = await getCourseSummary(courseId)
        setSelectedSummary(summary)
    }catch(e){
        Alert.alert("Error", "Failed to load course summary")
    }
  }

  useEffect(()=>{
    loadCourses()
  }, [])

  return (
    <View style={{flex:1, padding: 16}}>
        <Button title="Upload Course XML" onPress={handleUpload}/>

        {loading && <ActivityIndicator style={{marginVertical: 10}}/>}

        <FlatList
        data={courses}
        keyExtractor={(item)=> item.course_id}
        renderItem={({item})=>(
            <TouchableOpacity onPress={()=> viewSummary(item.course_id)} style={{padding: 12, borderBottomWidth: 1, borderColor: "#ccc"}}>
                <Text style={{fontSize: 16, fontWeight: "bold"}}>{item.course_name}</Text>
                <Text>ID: {item.course_id}</Text>
                <Button title="Edit XML" onPress={()=>navigator.navigate("XMLEditor",{ courseId: item.course_id})}/>
                <Button title="View MCQs XML" onPress={()=>navigator.navigate("McqReview",{ courseId: item.course_id})}/>
            </TouchableOpacity>
        )}/>
        {selectedSummary && (
            <View style={{marginTop: 20, padding: 12, backgroundColor:"#f4f4f4"}}>
                <Text style={{fontWeight: "bold"}}>Course Summary</Text>
                <Text>Units: {selectedSummary.units}</Text>
                <Text>Chapters: {selectedSummary.chapters}</Text>
                <Text>Topics: {selectedSummary.topics}</Text>
            </View>
        )}
    </View>
  );
};

export default CourseManager;

const styles = StyleSheet.create({});
