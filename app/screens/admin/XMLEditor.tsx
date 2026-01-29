import { ActivityIndicator, Alert, Button, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { fetchCourseXML, saveCourseXML } from "../../services/xml.service";
import XMLEditorView from "../../components/editors/XMLEditorView";

type Props = {
  route: {
    params: {
      courseId: string;
    };
  };
};

const XMLEditor = ({ route }: Props) => {
  const { courseId } = route.params;
  const [xml, setXml] = useState("");
  const [loading, setLoading] = useState(true);
  const [dirty, setDirty] = useState(false)

  async function loadXML() {
    try{
        setLoading(true)
        const data = await fetchCourseXML(courseId)
        setXml(data)
    }catch(e){
        Alert.alert("Error", "Failed to load XML")
    }finally{
        setLoading(false)
    }
  }

  async function handleSave(xml:string) {
    try {
        
        await saveCourseXML(courseId, xml)
        setDirty(false)
        Alert.alert("Saved", "XML Saved. Processing will start automatically")
    }catch(e){
        Alert.alert("Error", "Failed to save XML")
    }
  }

  useEffect(()=>{
    loadXML()
  }, [courseId])

  if (loading){
    return <ActivityIndicator style={{flex:1}}/>
  }

  

  return (
    <View style={{flex: 1,padding: 12}}>
        <Text style={{fontSize: 24}}>Edit Course XML</Text>
        <XMLEditorView
        value={xml}
        onChange={(text)=>{
            setXml(text)
            setDirty(true)
        }}/>

        <Button
        title={dirty ? "Save XML": "Saved"} onPress={()=>handleSave(xml)} disabled={!dirty}/>
            </View>
  );
};

export default XMLEditor;

const styles = StyleSheet.create({});
