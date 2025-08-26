import React from 'react';
import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { UtilsFunc } from '@utils';

import { useTheme } from '@themes';
import { SignUp, VerifyOtp, CreatePassword } from '@screens';
import { Close, Error, Tick } from '@icons';

const BottomTab = createBottomTabNavigator();

export const BottomStacks = () => {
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
          borderTopColor: theme.colors.gradient1,
          borderTopWidth: 0.5,
          shadowColor: theme.colors.gradient2,
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 1,
          shadowRadius: 16,
          elevation: 2,
          paddingHorizontal: 40,
        },
        tabBarIcon: ({ focused }) => {
          if (route.name === 'SignUp') {
            return renderTabIcon(focused, Close, Close);
          } else if (route.name === 'VerifyOtp') {
            return renderTabIcon(focused, Error, Error);
          } else if (route.name === 'CreatePassword') {
            return renderTabIcon(focused, Tick, Tick);
          } else {
            return null;
          }
        },
        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: 10,
        },
        tabBarActiveTintColor: theme.colors.grey1,
        tabBarInactiveTintColor: theme.colors.grey2,
      })}
      initialRouteName="SignUp">
      <BottomTab.Screen name="SignUp" component={SignUp} />
      <BottomTab.Screen name="VerifyOtp" component={VerifyOtp} />
      <BottomTab.Screen name="CreatePassword" component={CreatePassword} />
    </BottomTab.Navigator>
  );
};
