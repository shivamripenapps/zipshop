import { useTheme } from '@themes';
import { responsiveWidth, SCREEN_WIDTH } from '@utils';
import React from 'react';
import { StyleSheet } from 'react-native';

export const StyleAddressComponent = () => {
  const { theme } = useTheme();
  return StyleSheet.create({
    container: {
      borderColor: '#EFEFEF',
      borderWidth: 1,
      borderRadius: 10,
      width: SCREEN_WIDTH / 1.12,
      marginVertical: responsiveWidth(5),
      // marginHorizontal: responsiveWidth(800)
    },
    button: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    linear: {
      width: responsiveWidth(10),
      height: responsiveWidth(10),
      borderRadius: responsiveWidth(5),
      backgroundColor: theme.colors.transparent0,
      alignItems: 'center',
      justifyContent: 'center',
    },
    linear_place: {
      width: 68,
      height: 36,
      borderRadius: responsiveWidth(1),
      backgroundColor: theme.colors.transparent0,
      alignItems: 'center',
      justifyContent: 'center',
    },
    iconRow: {
      flexDirection: 'row',
      //   justifyContent: 'space-between',
      //   alignItems: 'center',
      marginRight: 10,
    },
  });
};
