import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import { MCQ } from "../../models/MCQ";
import { approveMCQ, fetchMCQs, rejectMCQ, updateMCQ } from "../../services/mcq.service";
import MCQCard from "../../components/quiz/MCQCard";

type Props = {
  route: {
    params: {
      courseId: string;
    };
  };
};

const McqReview = ({route}: Props) => {
    const {courseId} = route.params
    const [mcqs, setMcqs] = useState<MCQ[]>([])
    const [loading, setLoading] = useState(true)

    async function loadMCQs() {
        try{
            setLoading(true)
            const data = await fetchMCQs(courseId)
            setMcqs(data)
        }catch{
            Alert.alert("Error", "Failed to load MCQs")
        }finally{
            setLoading(false)
        }
    }

    async function handleApprove(mcqId: string) {
        await approveMCQ(courseId, mcqId)
        loadMCQs()
    }

    async function handleReject(mcqId: string) {
        await rejectMCQ(courseId, mcqId)
        loadMCQs()
    }

    async function handleSaveEdit(updated: MCQ) {
        await updateMCQ(courseId, updated.mcqId!, updated)
        loadMCQs()
    }

    if (loading){
        return (
            <ActivityIndicator style={{flex: 1}}/>
        )
    }

    return (
    <View style={{flex:1, padding: 12}}>
     <FlatList
     data={mcqs}
     keyExtractor={(item, index)=>index.toString()}
     renderItem={({item, index})=> (
        <MCQCard mcq={item} onApprove={()=>handleApprove} onReject={()=> handleReject}
        onSaveEdit={handleSaveEdit}/>
     )}
     />
    </View>
  );
};

export default McqReview;

const styles = StyleSheet.create({});
