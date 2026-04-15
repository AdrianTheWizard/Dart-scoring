import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import HomeScreen from './src/screens/HomeScreen';
import SetupScreen from './src/screens/SetupScreen';
import GameScreen from './src/screens/GameScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [gameConfig, setGameConfig] = useState(null);

  return (
    <NavigationContainer>
      <StatusBar style="light" translucent={false} />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerStyle: { backgroundColor: '#0f172a' }, headerTintColor: '#ffffff' }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Setup">
          {(props) => <SetupScreen {...props} setGameConfig={setGameConfig} />}
        </Stack.Screen>
        <Stack.Screen name="Game">
          {(props) => <GameScreen {...props} gameConfig={gameConfig} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
