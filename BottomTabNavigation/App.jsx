import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from './src/screens/Home';
import Profile from './src/screens/Profile';
import Search from './src/screens/Search';
import { NavigationContainer } from '@react-navigation/native';
import Login from './src/screens/Login';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName="Login"
      screenOptions={{
        tabBarActiveTintColor: '#FF6700',
        tabBarInactiveBackgroundColor: '#008e9b',
        tabBarActiveBackgroundColor: '#adc5cf',
        headerStyle: {
          backgroundColor: '#008e9b',
        },
        tabBarInactiveTintColor: 'black',
        tabBarLabelStyle: {
          fontWeight: 'bold',
          fontSize: 15,
        },
        tabBarStyle: {
          height: 80,
        },
      }}
    >
      <Tab.Screen name="Login" component={Login} />
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="User" component={Profile} />
      <Tab.Screen name="Search" component={Search} />
    </Tab.Navigator>
  );
};

const App = () => {
  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  );
};

export default App;
