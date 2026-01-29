import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { Slot, Stack } from 'expo-router'
import { Colors } from '../constants/Colors'
import { StatusBar } from 'expo-status-bar'
import { NotesProvider } from '../context/NotesContext';


const RootLayout = () => {
  const colorSchema = useColorScheme()
  const theme = Colors[colorSchema] ?? Colors.light
  return (
         <NotesProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: 'My Notes' }} />
        <Stack.Screen name="addNote" options={{ title: 'Add Note' }} />
      </Stack>
    </NotesProvider>

    
  )
}

export default RootLayout

const styles = StyleSheet.create({})