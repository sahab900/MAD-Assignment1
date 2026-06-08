import React, { useState } from 'react';
import { View, Text, Switch, TouchableOpacity } from 'react-native';
import { globalStyles } from './globalStyles';

export default function SettingsScreen({ setScreen }) {
  const [isDark, setIsDark] = useState(false);

  return (
    <View style={[globalStyles.container, { backgroundColor: isDark ? '#222' : '#fff' }]}>
      <Text style={[globalStyles.title, { color: isDark ? '#fff' : '#000' }]}>Settings</Text>
      
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
        <Text style={{ color: isDark ? '#fff' : '#000', marginRight: 10 }}>Dark Mode</Text>
        <Switch value={isDark} onValueChange={setIsDark} />
      </View>

      <TouchableOpacity style={globalStyles.button} onPress={() => setScreen('home')}>
        <Text style={globalStyles.buttonText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}