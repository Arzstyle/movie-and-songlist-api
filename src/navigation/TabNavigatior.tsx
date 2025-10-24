import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';

import MovieListScreen from '../screens/MovieListScreen';
import SongListScreen from '../screens/SongListScreen';

export type RootTabParamList = {
  Movies: undefined;
  Songs: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = 'movie';

          if (route.name === 'Movies') {
            iconName = 'movie';
          } else if (route.name === 'Songs') {
            iconName = 'music-note';
          }

          // Return komponen Icon
          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#333',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: { backgroundColor: '#FFFFFF' },
        headerShown: true,
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerTitleAlign: 'center',
        headerTitleStyle: { fontWeight: 'bold' },
      })}
    >
      <Tab.Screen
        name="Movies"
        component={MovieListScreen}
        options={{ title: 'Movies' }}
      />
      <Tab.Screen
        name="Songs"
        component={SongListScreen}
        options={{ title: 'Songs' }}
      />
    </Tab.Navigator>
  );
}
