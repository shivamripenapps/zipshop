import * as React from 'react';
import { View, StatusBar, ScrollView } from 'react-native';
import { Shimmer } from '@components';
import { useTheme, getThemedDefaultStyles } from '@themes';

type Props = {
  children: React.ReactNode;
  loaderStatus?: boolean;
  moreStyles?: {};
  isModal?: boolean;
  statusBarColor?: string;
  translucent?: boolean;
};

export const CommonBox: React.FC<Props> = ({
  children,
  loaderStatus = false,
  moreStyles,
  isModal,
  statusBarColor = 'transparent',
  translucent = true,
}): React.JSX.Element => {
  const { theme, currentThemeName } = useTheme();
  const Colors = theme.colors;
  const themedStyles = getThemedDefaultStyles(theme);

  return (
    <View
      style={[
        !isModal ? themedStyles.commonBox : themedStyles.commonModalBox,
        moreStyles,
      ]}>
      <StatusBar
        barStyle={
          currentThemeName === 'light' ? 'dark-content' : 'light-content'
        }
        backgroundColor={statusBarColor || Colors.transparent0}
        translucent={translucent}
      />
      {/* {children} */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20, alignItems: 'center' }}
        style={{ width: '100%' }}
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="never"
        automaticallyAdjustKeyboardInsets>
        {children}
      </ScrollView>
      {loaderStatus && <Shimmer loaderStatus={loaderStatus} />}
    </View>
  );
};
