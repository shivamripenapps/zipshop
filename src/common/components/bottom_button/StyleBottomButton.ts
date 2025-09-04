import React from 'react';
import { View, StyleSheet } from 'react-native';
import { CommonButton } from '@components';
import { useTheme } from '@themes';
import { responsiveFontSize, responsiveHeight } from '@utils';
import { UtilsFunc } from '@utils';

export const StyleBottomButton = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.colors.primary,
      shadowColor: '#000000',
      shadowOffset: {
        width: 0,
        height: -2,
      },
      shadowOpacity: 0.05,
      shadowRadius: 16,
      elevation: 8,
      height: UtilsFunc?.isIos() ? 100 : 90,
      paddingBottom: 20,
    },
  });
};
