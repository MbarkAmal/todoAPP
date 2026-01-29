import { View, TextInput, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useContext, useState } from 'react';
import { useRouter } from 'expo-router';
import { NotesContext } from '../context/NotesContext';

export default function AddNote() {
  const router = useRouter();
  const { notes, setNotes } = useContext(NotesContext);
  const [text, setText] = useState('');

  const saveNote = () => {
    if (!text.trim()) return;

    setNotes([
      ...notes,
      { id: Date.now().toString(), text }
    ]);

    router.back();
  };

  return (
    <View style={styles.container}>
     <TextInput
  placeholder="Write your note..."
  style={styles.input}
  value={text}
  onChangeText={setText}
  multiline // for long text
  textAlignVertical="top" //
/>

<TouchableOpacity style={styles.saveBtn} onPress={saveNote}>
  <Text style={styles.saveText}>Save Note</Text>
</TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },

  input: {
    backgroundColor: '#fff',
    height: 160,
    padding: 16,
    borderRadius: 14,
    fontSize: 16,
    marginBottom: 20,
    elevation: 2,
  },

  saveBtn: {
    backgroundColor: '#080808',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },

  saveText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
