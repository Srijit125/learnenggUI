import { StyleSheet, Text, TextInput, View } from "react-native";
import React from "react";

type Props = {
  value: string;
  onChange: (text: string) => void;
};

const XMLEditorView = ({ value, onChange }: Props) => {
  return (
    <View style={styles.container}>
      <TextInput
        value={value}
        onChange={onChange}
        multiline
        autoCapitalize={false}
        autoCorrect={false}
        spellCheck={false}
        style={styles.editor}
        textAlignVertical="top"
      />
    </View>
  );
};

export default XMLEditorView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 10,
  },
  editor: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    fontFamily: "monospace",
    fontSize: 14,
    backgroundColor: "#fafafa",
  },
});
