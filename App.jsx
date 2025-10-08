import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from './src/components/Login';
import Register from './src/components/Register';
import Form from './src/components/Form'
import ListOfCrop from './src/components/ListOfCrop'

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="SignUp" component={Register} />
        <Stack.Screen name='Form' component={Form} />
        <Stack.Screen name='ListOfCrops' component={ListOfCrop} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
