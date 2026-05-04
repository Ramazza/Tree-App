import { StyleSheet, TextInput } from 'react-native';

export function Input(props: any) {
  return <TextInput {...props} style={styles.input} placeholderTextColor="#999" />;
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: "#F9F9F9",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
});