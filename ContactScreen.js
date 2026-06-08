import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { globalStyles } from './globalStyles';

export default function ContactScreen({ setScreen }) {
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Contact Screen</Text>
      <TextInput style={globalStyles.input} placeholder="Email" inputMode="email" />
      
      <TouchableOpacity 
        style={globalStyles.button} 
        onPress={() => Alert.alert('Submitted', 'Your message was sent!')}
      >
        <Text style={globalStyles.buttonText}>Submit</Text>
      </TouchableOpacity>

      <TouchableOpacity style={globalStyles.button} onPress={() => setScreen('home')}>
        <Text style={globalStyles.buttonText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}