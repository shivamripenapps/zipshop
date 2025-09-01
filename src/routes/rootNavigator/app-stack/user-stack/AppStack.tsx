import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { Home, MyProfile, Profile } from '@screens';
import { Login, Forget, Reset, Home, ProductDetails } from '@screens';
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
        name="MyProfile"
        component={MyProfile}
        options={{ headerShown: false }}
      />
      <AppStack.Screen name="Profile" component={Profile} />
      <AppStack.Screen
        name="ProductDetails"
        component={ProductDetails}
        options={{ headerShown: false }}
      />
    </AppStack.Navigator>
  );
};
