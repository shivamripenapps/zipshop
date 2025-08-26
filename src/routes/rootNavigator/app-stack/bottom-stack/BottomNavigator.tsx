import React from 'react';
import { View, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { responsiveFontSize, UtilsFunc } from '@utils';
import { Home, Categories, Favourite, MyCart, Profile } from '@screens';
import {
  Home_icon,
  Like,
  Cart,
  myProfile,
  myCategories,
  Mycategoryfocused,
  Homeunfocused,
  Myprofilefocused,
  Cartfocused,
  Favouritefocused,
} from '@icons';
import { useTheme } from '@themes';

const BottomTab = createBottomTabNavigator();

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
            return renderTabIcon(focused, Homeunfocused, Home_icon);
          } else if (route.name === 'Categories') {
            return renderTabIcon(focused, myCategories, Mycategoryfocused);
          } else if (route.name === 'Favourite') {
            return renderTabIcon(focused, Like, Favouritefocused);
          } else if (route.name === 'MyCart') {
            return renderTabIcon(focused, Cart, Cartfocused);
          } else if (route.name === 'Profile') {
            return renderTabIcon(focused, myProfile, Myprofilefocused);
          } else {
            return null;
          }
        },
        tabBarLabelStyle: {
          fontSize: 12,
          // fontFamily: FONTS.Poppins_Regular,
          marginTop: 10,
        },
        tabBarActiveTintColor: theme.colors.gradient1,
        tabBarInactiveTintColor: theme.colors.subtext,
      })}
      initialRouteName="Home">
      <BottomTab.Screen name="Home" component={Home} />
      <BottomTab.Screen name="Categories" component={Categories} />
      <BottomTab.Screen name="Favourite" component={Favourite} />
      <BottomTab.Screen name="MyCart" component={MyCart} />
      <BottomTab.Screen name="Profile" component={Profile} />
    </BottomTab.Navigator>
  );
};
