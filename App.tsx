import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TabNavigator from './src/navigation/TabNavigatior';
import MovieDetailScreen from './src/screens/MovieDetailScreen';
import SongDetailScreen from './src/screens/SongDetailScreen';
import { Film } from './src/api/data';

export type RootStackParamList = {
  Main: undefined;
  MovieDetail: { id: string; title?: string };
  SongDetail: { id: string; title?: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <Stack.Navigator initialRouteName="Main">
        <Stack.Screen
          name="Main"
          component={TabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="MovieDetail"
          component={MovieDetailScreen}
          options={({ route }) => ({
            title: route.params?.title || 'Movie Detail',
          })}
        />
        <Stack.Screen
          name="SongDetail"
          component={SongDetailScreen}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
