import 'react-native-gesture-handler';
import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { SplashStacks } from './splash-stack/SplashStacks';
import { AuthStacks } from './auth-stack/AuthStacks';
import { AppStacks } from './app-stack/user-stacks/AppStacks';

const RootStack = createStackNavigator();

export const RootNavigator: React.FC = () => {
  return (
    <RootStack.Navigator initialRouteName="AuthStacks">
      <RootStack.Screen
        name="SplashStacks"
        component={SplashStacks}
        options={{ headerShown: false }}
      />
      <RootStack.Screen
        name="AuthStacks"
        component={AuthStacks}
        options={{ headerShown: false }}
      />
      <RootStack.Screen
        name="AppStacks"
        component={AppStacks}
        options={{ headerShown: false }}
      />
    </RootStack.Navigator>
  );
};
