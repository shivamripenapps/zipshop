import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { RootNavigator } from '../rootNavigator/RootNavigator';
import { Provider } from 'react-redux';
import { store, persistor } from '@redux';
import { PersistGate } from 'redux-persist/integration/react';
import { ThemeProvider } from '@themes';
import {
  Loader,
  CommonToaster,
  CommonPopup,
  CommonErrorScreen,
} from '@components';
import { navigationRef } from '@hooks';

export const InitialNavigator: React.FC = () => {
  const themeState = store.getState().theme;
  // Provide a dummy setTheme or implement as needed
  const themeContextValue = {
    ...themeState,
    currentThemeName: themeState.theme || 'default',
    setTheme: () => {}, // Replace with actual implementation if available
  };

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ThemeProvider>
          <NavigationContainer ref={navigationRef}>
            <RootNavigator />
            <Loader />
            <CommonToaster />
            <CommonPopup />
            <CommonErrorScreen />
          </NavigationContainer>
        </ThemeProvider>
      </PersistGate>
    </Provider>
  );
};
