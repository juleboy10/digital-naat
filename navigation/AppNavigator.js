import JoinTontineScreen from '../screens/JoinTontineScreen';
import TontineDejaDemarreeScreen from '../screens/TontineDejaDemarreeScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import PendingTontineDetailScreen from '../screens/PendingTontineDetailScreen';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import Tontineterminee from '../screens/Tontineterminee';
import JoinDashboard from '../screens/JoinDashboard'; 

const Stack = createStackNavigator();

function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Home">
        
        <Stack.Screen 
          name="JoinTontine" 
          component={JoinTontineScreen} 
          options={{ title: 'Rejoindre Tontine' }}
        />
        <Stack.Screen 
          name="TontineDejaDemarree" 
          component={TontineDejaDemarreeScreen} 
          options={{ title: 'Tontine déjà démarrée' }}
        />
        <Stack.Screen 
          name="PendingTontineDetail" 
          component={PendingTontineDetailScreen} 
          options={{ title: 'Détail Tontine' }}
        />
        <Stack.Screen 
          name="Notifications" 
          component={NotificationsScreen} 
          options={{ title: 'Notifications' }}
        />
        <Stack.Screen 
          name="Tontineterminee" 
          component={Tontineterminee} 
          options={{ title: 'Tontineterminee' }}
        />
        <Stack.Screen 
          name="JoinDashboard" 
          component={JoinDashboard} 
          options={{ title: 'Mon tableau' }}
        />
        
      
        <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
  
}

// Update the navigation for 'Join Tontine' button
function JoinTontineButton() {
  return (
    <TouchableOpacity onPress={() => { /* Aucune action de navigation */ }}>
      <Text>Rejoindre la Tontine</Text>
    </TouchableOpacity>
  );
}

export default AppNavigator;
