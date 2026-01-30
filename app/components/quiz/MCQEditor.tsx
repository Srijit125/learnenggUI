import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { MCQ } from "../../models/MCQ";

type Props = {
  mcq: MCQ;
  onSave: (updated: MCQ) => void;
  onCancel: () => void;
};

export default function MCQEditor({ mcq, onSave, onCancel }: Props) {
  const [question, setQuestion] = useState(mcq.Question);
  const [options, setOptions] = useState([...mcq.Options]);
  const [answerIndex, setAnswerIndex] = useState(mcq.AnswerIndex);

  function updateOption(index: number, text: string) {
    const updated = [...options];
    updated[index] = text;
    setOptions(updated);
  }

  function save() {
    onSave({
      ...mcq,
      Question: question,
      Options: options,
      AnswerIndex: answerIndex,
      Approved: false,
    });
  }

  return (
    <View style={styles.editorContainer}>
      <Text style={styles.titleText}>Edit Question</Text>
      <TextInput
        value={question}
        onChangeText={setQuestion}
        style={styles.questionInput}
      />
      {options.map((opt, idx) => (
        <View key={idx} style={styles.optionContainer}>
          <Text> Option {String.fromCharCode(65 + idx)}</Text>
          <TextInput
            value={opt}
            onChangeText={(t) => updateOption(idx, t)}
            style={[
              styles.optionInput,
              {
                backgroundColor: idx === answerIndex ? "#d1ffd6" : "white",
              },
            ]}
          />
          <Button
            title={idx === answerIndex ? "Correct Answer" : "Mark Correct"}
            onPress={() => setAnswerIndex(idx)}
          />
        </View>
      ))}

      <View style={styles.buttonRow}>
        <Button title="Save" onPress={save} />
        <Button title="Cancel" onPress={onCancel} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  editorContainer: {
    padding: 10,
    backgroundColor: "#f9f9f9",
  },
  titleText: {
    fontWeight: "bold",
  },
  questionInput: {
    borderWidth: 1,
    marginVertical: 5,
    padding: 6,
  },
  optionContainer: {
    marginVertical: 4,
  },
  optionInput: {
    borderWidth: 1,
    padding: 6,
  },
  buttonRow: {
    flexDirection: "row",
    marginTop: 10,
  },
});
