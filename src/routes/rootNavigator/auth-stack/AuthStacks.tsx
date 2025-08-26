import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import {
  CreateAccount,
  SignUp,
  CreatePassword,
  VerifyOtp,
  AddAddress,
} from '@screens';

const AuthStack = createStackNavigator();

export const AuthStacks: React.FC = () => {
  return (
    <AuthStack.Navigator
      initialRouteName="SignUp"
      screenOptions={{ headerShown: false }}>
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
