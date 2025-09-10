import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import {
  Home,
  MyProfile,
  Profile,
  Address,
  TermsAndCondition,
  PrivacyPolicy,
  MyCart,
  Checkout,
  ContactUs,
} from '@screens';
import { BottomTabNavigator } from '../bottom-stack/BottomNavigator';

const AppStack = createStackNavigator();

export const AppStacks: React.FC = () => {
  return (
    <AppStack.Navigator
      initialRouteName="BottomTab"
      screenOptions={{ headerShown: false }}>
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
      {/* <AppStack.Screen
        name="MyProfile"
        component={MyProfile}
        options={{ headerShown: false }}
      /> */}
      <AppStack.Screen name="Profile" component={Profile} />
      <AppStack.Screen name="TermsAndCondition" component={TermsAndCondition} />
      <AppStack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
      <AppStack.Screen name="Address" component={Address} />
      <AppStack.Screen name="MyCart" component={MyCart} />
      <AppStack.Screen name="Checkout" component={Checkout} />
      <AppStack.Screen name="ContactUs" component={ContactUs} />
    </AppStack.Navigator>
  );
};
