import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from './src/screens/WelcomeScreen';
import PokemonScreen from './src/screens/PokemonScreen';
import LikedPokemonScreen from './src/screens/LikedPokemonScreen';
import { LikedProvider } from './src/context/LikedContext';

const Stack = createNativeStackNavigator(); 
const App = () => {
  return (
    <LikedProvider>
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown:false}}>
        <Stack.Screen name={'welcome'} component={WelcomeScreen} />
        <Stack.Screen name={'pokemon'} component={PokemonScreen} />
        <Stack.Screen name={'likedpokemonScreen'} component={LikedPokemonScreen} />
      </Stack.Navigator>
    </NavigationContainer>
    </LikedProvider>
  );
};

export default App;
