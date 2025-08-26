import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { Login, Forget, Reset } from '@screens';
import { NavigationContainer } from '@react-navigation/native';
import { BottomTabNavigator } from '../app-stack/bottom-stack/BottomNavigator';
const AuthStack = createStackNavigator();

export const AuthStacks: React.FC = () => {
  return (
    <AuthStack.Navigator initialRouteName="Login">
      <AuthStack.Screen
        name="Login"
        component={Login}
        options={{ headerShown: false }}
      />

      <AuthStack.Screen
        name="Forget"
        component={Forget}
        options={{ headerShown: false }}
      />

      <AuthStack.Screen
        name="Reset"
        component={Reset}
        options={{ headerShown: false }}
      />
    </AuthStack.Navigator>

    //yaha sari screens add hongi
  );
};
