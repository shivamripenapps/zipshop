import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { Login, Forget, Reset, Home } from '@screens';
import { BottomTabNavigator } from '../bottom-stack/BottomNavigator';
import { AuthStacks } from '../../auth-stack/AuthStacks';

const AppStack = createStackNavigator();

export const AppStacks: React.FC = () => {
  return (
    <AppStack.Navigator initialRouteName="BottomTab">
      <AppStack.Screen
        name="BottomTab"
        component={BottomTabNavigator}
        options={{ headerShown: false }}
      />
      <AppStack.Screen
        name="Home"
        component={Home}
        options={{ headerShown: false }}
      />
    </AppStack.Navigator>
  );
};
