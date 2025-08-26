import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import {
  CreateAccount,
  SignUp,
  CreatePassword,
  VerifyOtp,
  AddAddress,
} from '@screens';
import { ProdductDetails } from 'src/screens/app/ProductDetails';
import { BottomStacks } from '../bottom-stacks/BottomStacks';

const AppStack = createStackNavigator();

export const AppStacks: React.FC = () => {
  return (
    <AppStack.Navigator
      initialRouteName="BottomStacks"
      screenOptions={{ headerShown: false }}>
      <AppStack.Screen
        name="BottomStacks"
        component={BottomStacks}
        // options={{ headerShown: false }}
      />
      <AppStack.Screen name="ProductDetails" component={ProdductDetails} />
    </AppStack.Navigator>
  );
};
