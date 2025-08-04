import 'react-native-gesture-handler';
import * as React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {SplashStacks} from './splash-stack/SplashStacks';

const RootStack = createStackNavigator();

export const RootNavigator: React.FC = () => {
  return (
    <RootStack.Navigator initialRouteName="SplashStack">
      <RootStack.Screen
        name="SplashStack"
        component={SplashStacks}
        options={{headerShown: false}}
      />
    </RootStack.Navigator>
  );
};
