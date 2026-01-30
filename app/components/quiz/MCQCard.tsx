import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { MCQ } from "../../models/MCQ";
import MCQEditor from "./MCQEditor";

type Props = {
  mcq: MCQ;
  onApprove: () => void;
  onReject: () => void;
  onSaveEdit: (mcq: MCQ) => void;
};

export default function MCQCard({
  mcq,
  onApprove,
  onSaveEdit,
  onReject,
}: Props) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <MCQEditor
        mcq={mcq}
        onSave={(updated) => {
          onSaveEdit(updated);
          setEditing(false);
        }}
        onCancel={() => setEditing(false)}
      />
    );
  }

  return (
    <View
      style={[
        styles.container,
        { borderColor: mcq.Validated ? "#4CAF50" : "#F44336" },
      ]}
    >
      <Text style={styles.questionText}>{mcq.Question}</Text>
      {mcq.Options.map((opt, i) => (
        <Text
          key={i}
          style={{ color: i === mcq.AnswerIndex ? "green" : "black" }}
        >
          {String.fromCharCode(65 + i)}. {opt}
        </Text>
      ))}
      <Text>Difficulty: {mcq.Difficulty}</Text>
      <Text>Validated: {mcq.Validated ? "Yes" : "No"}</Text>

      <View style={styles.buttonRow}>
        <Button title="Edit" onPress={()=> setEditing(true)} />
        <Button title="Approve" onPress={onApprove} />
        <Button title="Reject" onPress={onReject} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
  },
  questionText: {
    fontWeight: "bold",
  },
  buttonRow: {
    flexDirection: "row",
    marginTop: 10,
  },
});
