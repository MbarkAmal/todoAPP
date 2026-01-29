import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useContext } from 'react';
import { useRouter } from 'expo-router';
import { NotesContext } from '../context/NotesContext';
import { Ionicons } from '@expo/vector-icons';


export default function Home() {
  const router = useRouter();
  const { notes, setNotes } = useContext(NotesContext);

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  return (
    <View style={styles.container}>
       {notes.length === 0 ? (
              <Text style={styles.empty}>List Note empty </Text>
            ) : (
  <FlatList
    data={notes}
      contentContainerStyle={{ paddingBottom: 100 }}

    keyExtractor={(item) => item.id}
    renderItem={({ item }) => (
      <View style={styles.note}>
        <Text>{item.text}</Text>

          <TouchableOpacity onPress={() => deleteNote(item.id)}>
        <Ionicons name="trash" size={24} color="#080808" />
            </TouchableOpacity>
      </View>
    )}
  />
            )}

  {/* Floating Add Button */}
  <TouchableOpacity
    style={styles.fab}
    onPress={() => router.push('/addNote')}
  >
    <Text style={styles.fabIcon}>＋</Text>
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

fab: {
  position: 'absolute',
  right: 25,
  bottom: 80,
  width: 60,
  height: 60,
  borderRadius: 30,
  backgroundColor: '#080808',
  justifyContent: 'center',
  alignItems: 'center',
  elevation: 5,
},

fabIcon: {
  color: '#fff',
  fontSize: 25,
  fontWeight: 'bold',
},

note: {
  backgroundColor: '#fff',
  padding: 16,
  marginVertical: 8,
  borderRadius: 14,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  elevation: 2,
},

noteText: {
  flex: 1,
  fontSize: 15,
  marginRight: 10,
},




});
