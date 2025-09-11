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

export const useProductStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    pcName: {
      paddingLeft: responsiveWidth(2),
      marginLeft: responsiveWidth(0.5),
      fontSize: responsiveFontSize(1.7),
      textAlign: 'center',
    },

    pcContainer: {
      borderRadius: responsiveWidth(5),
      backgroundColor: theme.colors.productcard,
      overflow: 'hidden',
      marginLeft: responsiveWidth(3),
      height: responsiveHeight(25),
      width: responsiveWidth(30),
      paddingVertical: responsiveHeight(1),
      marginTop: responsiveHeight(1),
      // marginVertical: responsiveHeight(0.5),
    },

    pcNameContainer: {
      paddingHorizontal: responsiveWidth(1),
      paddingVertical: responsiveHeight(0.5),
      alignItems: 'center',
      backgroundColor: theme.colors.productcard,
    },

    pcWeight: {
      marginTop: responsiveHeight(0.5),
      marginBottom: responsiveHeight(0.5),
      textAlign: 'center',
      color: theme.colors.subtext,
    },

    pcPriceSection: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },

    pcPrice: {
      fontWeight: '600',
      marginRight: responsiveWidth(2),
    },

    pcStrikePrice: {
      textDecorationLine: 'line-through',
      color: theme.colors.subtext,
    },

    pcAddButton: {
      borderWidth: 1,
      borderColor: theme.colors.transparent0,
      borderRadius: 20,
      alignItems: 'center',
      width: 105,
      height: 30,
      justifyContent: 'center',
      backgroundColor: theme.colors.primary,
    },

    pcAddText: {
      alignItems: 'center',
    },
  });
};
