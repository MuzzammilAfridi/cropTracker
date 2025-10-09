import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

import Login from './src/components/Login';
import Register from './src/components/Register';
import Form from './src/components/Form';
import ListOfCrop from './src/components/ListOfCrop';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabs = () => (
  <Tab.Navigator screenOptions={{ headerShown: false }}>
    <Tab.Screen
      name="Add Crop"
      component={Form}
      options={{
        tabBarIcon: ({ focused }) => (
          <Image
            source={require('./images/line.png')} // your image path
            style={{
              width: 24,
              height: 24,
              tintColor: focused ? '#075E54' : '#8e8e93', // optional tint
            }}
          />
        ),
      }}
    />
    <Tab.Screen
      name="Crops List"
      component={ListOfCrop}
      options={{
        tabBarIcon: ({ focused }) => (
          <Image
            source={require('./images/line.png')} // your image path
            style={{
              width: 24,
              height: 24,
              tintColor: focused ? '#075E54' : '#8e8e93', // optional tint
            }}
          />
        ),
      }}
    />
  </Tab.Navigator>
);

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="SignUp" component={Register} />
        <Stack.Screen name="MainApp" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
