// src/navigation/AppNavigator.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuth } from '../store/AuthContext';

// Import actual screens
import AuthScreen from '../screens/AuthScreen';
import MainNavigator from '../screens/MainNavigator'; // This is the tab navigator
import DetailScreen from '../screens/DetailScreen';
import AddEditScreen from '../screens/AddEditScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
  const { isAuthenticated } = useAuth();

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false, // Hide header by default for cleaner look
        }}
      >
        {/* Conditionally render screens based on authentication status */}
        {!isAuthenticated ? (
          <Stack.Screen name="Auth" component={AuthScreen} />
        ) : (
          <Stack.Screen name="Main" component={MainNavigator} />
        )}

        {/* Screens that can be navigated to modally or from specific contexts */}
        <Stack.Screen name="Detail" component={DetailScreen} />
        <Stack.Screen name="AddEdit" component={AddEditScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
