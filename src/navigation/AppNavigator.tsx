import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {
  HomeScreen,
  CharacterDetailScreen,
  SearchScreen,
} from '../screens';
import type {RootStackParamList} from '../types';

const Stack = createStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          cardStyle: {backgroundColor: '#F5F5F5'},
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen
          name="CharacterDetail"
          component={CharacterDetailScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen name="Search" options={{headerShown: true, title: 'Buscar'}} component={SearchScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
