import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import {
  Profile,
  Address,
  TermsAndCondition,
  PrivacyPolicy,
  MyProfile,
  SearchScreen,
  UploadList,
  Categories,
  MyCart,
  ReferEarn,
  MyWallet,
  RewardHistory,
  Checkout,
  ContactUs,
  MyBookings,
  OngoingDetails,
  ReturnProductSelected,
  MyOrderlist,
  DeliveredDetails,
  CancelledDetails,
  ProductReturn,
  Notification,
  OrderUpdate,
  ReturnDetails,
} from '@screens';
import { BottomTabNavigator } from '../bottom-stack/BottomNavigator';

const AppStack = createStackNavigator();

export const AppStacks: React.FC = () => {
  return (
    <AppStack.Navigator
      initialRouteName="BottomTab"
      screenOptions={{ headerShown: false }}>
      <AppStack.Screen name="BottomTab" component={BottomTabNavigator} />
      <AppStack.Screen name="MyProfile" component={MyProfile} />
      <AppStack.Screen name="Profile" component={Profile} />
      <AppStack.Screen name="TermsAndCondition" component={TermsAndCondition} />
      <AppStack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
      <AppStack.Screen name="Address" component={Address} />
      <AppStack.Screen name="SearchScreen" component={SearchScreen} />
      <AppStack.Screen name="UploadList" component={UploadList} />
      <AppStack.Screen name="Categories" component={Categories} />
      <AppStack.Screen name="MyCart" component={MyCart} />
      <AppStack.Screen name="MyWallet" component={MyWallet} />
      <AppStack.Screen name="RewardHistory" component={RewardHistory} />
      <AppStack.Screen name="Checkout" component={Checkout} />
      <AppStack.Screen name="ContactUs" component={ContactUs} />
      <AppStack.Screen name="MyBookings" component={MyBookings} />
      <AppStack.Screen name="MyOrderlist" component={MyOrderlist} />
      <AppStack.Screen name="OngoingDetails" component={OngoingDetails} />
      <AppStack.Screen name="DeliveredDetails" component={DeliveredDetails} />
      <AppStack.Screen name="CancelledDetails" component={CancelledDetails} />
      <AppStack.Screen name="ReturnDetails" component={ReturnDetails} />
      <AppStack.Screen
        name="ReturnProductSelected"
        component={ReturnProductSelected}
      />
      <AppStack.Screen name="ProductReturn" component={ProductReturn} />
      <AppStack.Screen name="Notification" component={Notification} />
      <AppStack.Screen name="OrderUpdate" component={OrderUpdate} />
    </AppStack.Navigator>
  );
};
