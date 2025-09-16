import React from 'react';
import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { UtilsFunc } from '@utils';
import {
  Home,
  Categories,
  Favourite,
  Profile,
  MyProfile,
  ReferEarn,
  // UploadList,
} from '@screens';
import {
  myProfile,
  Home_unfocused,
  Myprofilefocused,
  Refer,
  Referfocused,
  Product,
  Home_focused,
  Product_focused,
} from '@icons';
import { useTheme } from '@themes';

const BottomTab = createBottomTabNavigator();

const Stack = createStackNavigator();

// function ProfileStack() {
//   return (
//     // <Stack.Navigator screenOptions={{ headerShown: false }}>
//       {/* <Stack.Screen name="ProfileHome" component={Profile} /> */}
//       {/* <Stack.Screen name="UploadList" component={UploadList} /> */}
//     </Stack.Navigator>
//   );
// }

export const BottomTabNavigator = () => {
  const { theme } = useTheme();

  const iconSize = {
    width: 26,
    height: 26,
  };

  const renderTabIcon = (
    focused: boolean,
    UnfocusedIcon: any,
    FocusedIcon: any,
  ) => (
    <View style={{ alignItems: 'center' }}>
      {focused && (
        <View
          style={{
            width: 48,
            height: 3,
            backgroundColor: theme.colors.primary,
            // backgroundColor: 'red',
            borderBottomStartRadius: 5,
            borderBottomEndRadius: 5,
            marginBottom: 9,
          }}
        />
      )}
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: !focused ? 10 : 0,
          width: iconSize.width,
          height: iconSize.height,
          // backgroundColor: 'red',
        }}>
        {focused ? (
          <FocusedIcon width={iconSize.width} height={iconSize.height} />
        ) : (
          <UnfocusedIcon width={iconSize.width} height={iconSize.height} />
        )}
      </View>
    </View>
  );

  return (
    <BottomTab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          height: UtilsFunc?.isIos() ? 80 : 75,
          backgroundColor: theme.colors.primary,
          // backgroundColor: 'red',
          borderTopColor: theme.colors.primary,
          borderTopWidth: 0.5,
          shadowColor: theme.colors.borderColor1,
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 1,
          shadowRadius: 16,
          elevation: 2,
          paddingHorizontal: 15,
        },
        tabBarIcon: ({ focused }) => {
          if (route.name === 'Home') {
            return renderTabIcon(focused, Home_unfocused, Home_focused);
          } else if (route.name === 'Products') {
            return renderTabIcon(focused, Product, Product_focused);
          } else if (route.name === 'Refer & Earn') {
            return renderTabIcon(focused, Refer, Referfocused);
          } else if (route.name === 'Profile') {
            return renderTabIcon(focused, myProfile, Myprofilefocused);
          } else {
            return null;
          }
        },
        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: 10,
        },
        tabBarActiveTintColor: theme.colors.gradient1,
        tabBarInactiveTintColor: theme.colors.subtext,
      })}
      initialRouteName="Home">
      <BottomTab.Screen name="Home" component={Home} />
      <BottomTab.Screen name="Products" component={Categories} />
      <BottomTab.Screen name="Refer & Earn" component={ReferEarn} />
      <BottomTab.Screen name="Profile" component={Profile} />
    </BottomTab.Navigator>
  );
};
