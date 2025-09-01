import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import {
  Login,
  Forget,
  Reset,
  CreateAccount,
  SignUp,
  CreatePassword,
  VerifyOtp,
  AddAddress,
  TermsAndCondition,
  PrivacyPolicy,
} from '@screens';

const AuthStack = createStackNavigator();

export const AuthStacks: React.FC = () => {
  return (
    <AuthStack.Navigator
      initialRouteName="SignUp"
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

      {/* dfcgvhbjnklfdnkjksgbfjdkbkgjknklml;kdlgbksjhgbkfnlgm; */}

      <AuthStack.Screen name="SignUp" component={SignUp} />

      {/* 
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
      */}

      {/*
      <AuthStack.Screen name="CreatePassword" component={CreatePassword} />
      <AuthStack.Screen name="AddAddress" component={AddAddress} /> */}
    </AuthStack.Navigator>
  );
};
