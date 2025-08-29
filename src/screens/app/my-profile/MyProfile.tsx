import React from 'react';
import { View } from 'react-native';
import { CommonBox, CommonText } from '@components';
import { useProfileStyles } from '../profile/component/style_profile';
import { useTheme } from '@themes';
import { LinearGradient } from 'react-native-linear-gradient';

export const MyProfile = () => {
  const styles_profile = useProfileStyles();
  const { theme } = useTheme();

  return (
    <CommonBox>
      <LinearGradient
        colors={[theme.colors.gradient1, theme.colors.gradient2]} // change as per theme
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles_profile.header}>
        <CommonText
          content="My Profile"
          size={22}
          color={theme.colors.primary}
          moreStyle={styles_profile.myProfile}
        />
      </LinearGradient>
    </CommonBox>
  );
};
