import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

// Import des écrans
import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import DashboardScreen from './screens/DashboardScreen';
import CreateTontineScreen from './screens/CreateTontineScreen';
import TontineSuccessScreen from './screens/TontineSuccessScreen';
import JoinTontineScreen from './screens/JoinTontineScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import TontineDashboardScreen from './screens/TontineDashboardScreen';
import PendingTontineDetailScreen from './screens/PendingTontineDetailScreen';
import StartedTontineScreen from './screens/StartedTontineScreen';
import TontineDejaDemarreeScreen from './screens/TontineDejaDemarreeScreen';
import Tontineterminee from './screens/Tontineterminee';
import ProfileScreen from './screens/ProfileScreen';
import JoinDashboard from './screens/JoinDashboard';



const Stack = createNativeStackNavigator();

export default function App() { 
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#006B5E',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Splash" 
          component={SplashScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Register" 
          component={RegisterScreen} 
          options={{ title: 'Inscription' }}
        />
        <Stack.Screen 
          name="Dashboard" 
          component={DashboardScreen} 
          options={{ headerShown: false }}
        />
       
        <Stack.Screen 
          name="CreateTontine" 
          component={CreateTontineScreen}
          options={{ title: 'Créer une tontine' }}
        />
        <Stack.Screen 
          name="TontineSuccess" 
          component={TontineSuccessScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="JoinTontine" 
          component={JoinTontineScreen}
          options={{ title: 'Rejoindre Tontine' }}
        />
        <Stack.Screen 
          name="Notifications" 
          component={NotificationsScreen} 
          options={{ title: 'Notifications' }}
        />
        <Stack.Screen 
          name="TontineDashboard" 
          component={TontineDashboardScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="PendingTontineDetail" 
          component={PendingTontineDetailScreen} 
          options={{ title: 'Détail Tontine' }} 
        />
        <Stack.Screen 
          name="StartedTontine" 
          component={StartedTontineScreen} 
          options={{ title: 'Tontines démarrées' }}
        />
        <Stack.Screen 
          name="TontineDejaDemarree" 
          component={TontineDejaDemarreeScreen} 
          options={{ title: 'Tontine déjà démarrée' }}
        />
        <Stack.Screen 
          name="Tontineterminee" 
          component={Tontineterminee} 
          options={{ title: 'Tontine terminée' }}
        />
        <Stack.Screen 
          name="ProfileScreen" 
          component={ProfileScreen} 
          options={{ title: 'Mon Profil' }}
        />
         <Stack.Screen 
          name="JoinDashboard" 
          component={JoinDashboard} 
          options={{ title: 'Mon Dashboard' }}
        />
               
        
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}