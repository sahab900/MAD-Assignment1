import React, { useState } from 'react';
import { View, Text, TextInput, Image, TouchableOpacity } from 'react-native';
import { globalStyles } from './globalStyles';

export default function ProfileScreen({ setScreen }) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');

  return (
    <View style={globalStyles.container}>
      <Image 
        source={{ uri: 'https://avatar.iran.liara.run/public/boy' }} 
        style={{ width: 100, height: 100, marginBottom: 20 }} 
      />
      <Text style={globalStyles.title}>Profile Screen</Text>
      
      <TextInput style={globalStyles.input} placeholder="Enter Name" onChangeText={setName} />
      <TextInput style={globalStyles.input} placeholder="Enter Age" keyboardType="numeric" onChangeText={setAge} />

      <Text style={{fontSize: 18}}>Live: {name} {age ? `(${age})` : ''}</Text>

      <TouchableOpacity style={[globalStyles.button, {marginTop: 30}]} onPress={() => setScreen('home')}>
        <Text style={globalStyles.buttonText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}