import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { Splash, AnimatedText, AnimatedLike, ProgressiveImage } from '@screens';

const SplashStack = createStackNavigator();

export const SplashStacks: React.FC = () => {
  return (
    <SplashStack.Navigator initialRouteName="ProgressiveImage">
      <SplashStack.Screen
        name="Splash"
        component={Splash}
        options={{ headerShown: false }}
      />
      <SplashStack.Screen
        name="AnimatedText"
        component={AnimatedText}
        options={{ headerShown: false }}
      />
      <SplashStack.Screen
        name="AnimatedLike"
        component={AnimatedLike}
        options={{ headerShown: false }}
      />
      <SplashStack.Screen
        name="ProgressiveImage"
        component={ProgressiveImage}
        options={{ headerShown: false }}
      />
    </SplashStack.Navigator>
  );
};
