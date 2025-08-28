import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { Login, Forget, Reset, Home, ProdductDetails } from '@screens';
import { BottomTabNavigator } from '../bottom-stack/BottomNavigator';

const AppStack = createStackNavigator();

export const AppStacks: React.FC = () => {
  return (
    <AppStack.Navigator initialRouteName="Home">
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
      <AppStack.Screen
        name="ProductDetails"
        component={ProdductDetails}
        options={{ headerShown: false }}
      />
    </AppStack.Navigator>
  );
};
