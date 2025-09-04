import React from 'react';
import { View, StyleSheet } from 'react-native';
import { CommonButton } from '@components';
import { useTheme } from '@themes';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from '@utils';
import { UtilsFunc } from '@utils';

export const StyleButtonGradient = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    container: {
      width: responsiveWidth(27),
      height: responsiveHeight(5),
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 25,
      marginRight: 10,
    },
    styleButton: {
      flexDirection: 'row',
      borderWidth: 1,
      borderColor: theme.colors.transparent0,
      borderRadius: 20,
      alignItems: 'center',
      height: responsiveHeight(4.5),
      width: responsiveWidth(26),
      // width: 105,
      // height: 40,
      justifyContent: 'space-evenly',
      backgroundColor: theme.colors.primary,
    },
  });
};
