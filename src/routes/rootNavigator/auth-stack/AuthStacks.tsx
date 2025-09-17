import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import {
  Login,
  CreateAccount,
  VerifyOtp,
  TermsAndCondition,
  PrivacyPolicy,
} from '@screens';

const AuthStack = createStackNavigator();

export const AuthStacks: React.FC = () => {
  return (
    <AuthStack.Navigator
      initialRouteName="Login"
      screenOptions={{ headerShown: false }}>
      <AuthStack.Screen
        name="Login"
        component={Login}
        // options={{ headerShown: false }}
      />
      <AuthStack.Screen name="VerifyOtp" component={VerifyOtp} />
      <AuthStack.Screen name="CreateAccount" component={CreateAccount} />
      <AuthStack.Screen
        name="TermsAndCondition"
        component={TermsAndCondition}
      />
      <AuthStack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
    </AuthStack.Navigator>
  );
};
