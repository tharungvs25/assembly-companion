import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

// Screens
import HomeScreen from '../screens/HomeScreen';
import AssemblyStepScreen from '../screens/AssemblyStepScreen';
import MRStatusScreen from '../screens/MRStatusScreen';
import HelpScreen from '../screens/HelpScreen';
import CompletionScreen from '../screens/CompletionScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1a1f2e',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'MR Assembly Guidance' }}
        />
        <Stack.Screen
          name="AssemblyStep"
          component={AssemblyStepScreen}
          options={{ title: 'Assembly Steps' }}
        />
        <Stack.Screen
          name="MRStatus"
          component={MRStatusScreen}
          options={{ title: 'MR Status' }}
        />
        <Stack.Screen
          name="Help"
          component={HelpScreen}
          options={{ title: 'Help' }}
        />
        <Stack.Screen
          name="Completion"
          component={CompletionScreen}
          options={{ title: 'Completion' }}
        />
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ title: 'Settings' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
