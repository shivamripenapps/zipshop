import { Platform, StyleSheet } from 'react-native';
import { useTheme } from '@themes';
import {
  responsiveHeight,
  responsiveWidth,
  SCREEN_WIDTH,
  SCREEN_HEIGHT,
  responsiveFontSize,
  Pixelate,
} from '@utils';

export const useBevStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    beverages: {
      overflow: 'hidden',
      width: 100,
      height: 110,
      // backgroundColor: '#ccc',
      marginHorizontal: 5,
      // justifyContent: 'center',
      // alignItems: 'center',
      marginTop: responsiveHeight(1),
      borderRadius: 10,
      marginLeft: 20,
    },

    //BeverageCard.tsx
    beverageCardContainer: {
      marginHorizontal: 10,
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
      marginBottom: responsiveHeight(2),
      // backgroundColor: theme.colors.gradient1,
      borderRadius : 10
    },

    beverageImageBox: {
      // width: responsiveWidth(25),
      // height: responsiveHeight(10),
      backgroundColor: theme.colors.transparent0,
      borderRadius: 5,
      overflow: 'hidden',
      alignItems: 'center',
      justifyContent: 'center',

    },

    beverageNameText: {
      marginTop: 6,
      fontWeight: '500',
      textAlign: 'center',
      fontSize: responsiveFontSize(1.7),
    },
  });
};
