import React, { useState } from 'react';
// import SplashScreen from 'react-native-splash-screen';
// import {RootState} from '@redux';
// import {useSelector} from 'react-redux';
import { useTheme } from '@themes';
import { CommonBox, CommonButton, CommonText, CommonInput } from '@components';

export const Splash: React.FC = () => {
  //const {userData} = useSelector((state: RootState) => state.auth);
  // const {theme} = useSelector((state: RootState) => state.theme);
  const [states, setStates] = useState({
    inputVal: '',
  });
  // Generate styles based on the current theme
  const { theme, setTheme, currentThemeName } = useTheme();

  // useEffect(() => {
  //   if (userData) {
  //     SplashScreen.hide();
  //     // write logic here for re-routing users to specific screen...
  //   }
  // }, [userData]);

  // if (!userData) return null;

  return (
    <CommonBox>
      <CommonText
        content={'Hi,'}
        color={theme.colors.secondary}
        size={20}
        lineHeight={30}
        fontType={'InterBold'}
        moreStyle={{ marginTop: 50 }}
      />
      <CommonInput
        placeholder="Enter your name"
        value={states.inputVal}
        onChangeText={(text: string) =>
          setStates(prev => ({ ...prev, inputVal: text }))
        }
        moreContainerStyle={{ marginVertical: 20 }}
      />
      <CommonButton
        width={'90%'}
        height={50}
        label="Change Theme"
        textColor={theme.colors.primary}
        textSize={20}
        onPress={() => setTheme(currentThemeName === 'dark' ? 'light' : 'dark')}
      />
    </CommonBox>
  );
};
