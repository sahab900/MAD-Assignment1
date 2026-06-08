import React, { useState } from 'react';
import HomeScreen from './HomeScreen';
import ProfileScreen from './ProfileScreen';
import SettingsScreen from './SettingsScreen';
import ContactScreen from './ContactScreen';

export default function App() {
  const [screen, setScreen] = useState('home');

  if (screen === 'profile') return <ProfileScreen setScreen={setScreen} />;
  if (screen === 'settings') return <SettingsScreen setScreen={setScreen} />;
  if (screen === 'contact') return <ContactScreen setScreen={setScreen} />;
  
  return <HomeScreen setScreen={setScreen} />;
}