import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { BottomTabNavigator } from '../app-stack/bottom-stack/BottomNavigator';
import {
  Login,
  Forget,
  Reset,
  CreateAccount,
  SignUp,
  CreatePassword,
  VerifyOtp,
  AddAddress,
} from '@screens';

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
      <AuthStack.Screen
        name="SignUp"
        component={SignUp}
        // options={{ headerShown: false }}
      />
      <AuthStack.Screen name="VerifyOtp" component={VerifyOtp} />
      <AuthStack.Screen name="CreatePassword" component={CreatePassword} />
      <AuthStack.Screen name="CreateAccount" component={CreateAccount} />
      <AuthStack.Screen name="AddAddress" component={AddAddress} />
    </AuthStack.Navigator>
  );
};
