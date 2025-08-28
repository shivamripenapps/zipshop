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

import type { FontTypes } from '@fonts';

export const ProductDetailsStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    main: {
      flex: 1,
    },

    headerContainer: {
      width: '100%',
      backgroundColor: theme.colors.tertiary,
      height: responsiveHeight(48),
      borderBottomLeftRadius: responsiveHeight(18),
      borderBottomRightRadius: responsiveHeight(18),
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: SCREEN_WIDTH,
      paddingHorizontal: responsiveWidth(5),
    },
    productImage: {
      alignSelf: 'center',
      marginTop: responsiveHeight(5),
    },
    productDetailsContainer: {
      width: responsiveWidth(90),
    },

    productWeightContainer: {
      width: responsiveWidth(25),
      height: responsiveHeight(4),
      marginTop: responsiveHeight(2),
      alignSelf: 'flex-start',
    },
    productWeight: {
      backgroundColor: theme.colors.weight,
      paddingVertical: 1,
      padding: responsiveWidth(1.5),
      alignSelf: 'flex-start',
    },
    productName: {
      // backgroundColor: 'skyblue',
      fontWeight: 'bold',
    },

    pcPriceSection: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: responsiveHeight(1.5),
    },

    pcPrice: {
      padding: responsiveWidth(1),
    },
    pcStrikePrice: {
      textDecorationLine: 'line-through',
    },
    boderline: {
      marginTop: responsiveHeight(1.5),
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.borderColor1,
    },
    productDescription: {
      marginTop: responsiveHeight(1.5),
      color: theme.colors.productDescription,
    },
    readMore: {
      color: theme.colors.gradient1,
      fontWeight: '600',
      marginTop: 4,
    },

    similarProductsHeading: {
      marginTop: responsiveHeight(1.5),
      marginBottom: responsiveHeight(1.5),
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: responsiveWidth(90),
    },

    pcContainer: {
      borderRadius: responsiveWidth(4),
      borderWidth: 1,
      borderColor: theme.colors.borderColor1,
      backgroundColor: theme.colors.primary,
      overflow: 'hidden',
      marginLeft: responsiveWidth(3),
    },

    pcImageContainer: {
      width: responsiveWidth(35),
      height: responsiveHeight(15),
      backgroundColor: theme.colors.borderColor1,
      paddingVertical: responsiveWidth(2),
    },

    pcImageOverlay: {
      position: 'absolute',
      right: 1,
      width: responsiveWidth(10),
      height: responsiveWidth(10),
      justifyContent: 'center',
      alignItems: 'center',
    },

    pcImageadditem: {
      position: 'absolute',
      bottom: 5,
      right: 8,
      backgroundColor: theme.colors.gradient1,
      width: responsiveWidth(6),
      height: responsiveWidth(6),
      borderRadius: responsiveWidth(3),
      justifyContent: 'center',
      alignItems: 'center',
    },

    pcWeightContainer: {
      width: responsiveWidth(25),
      height: responsiveHeight(4),

      justifyContent: 'center',
      // alignItems: 'flex-start',
      // marginTop: 6,
      padding: responsiveWidth(2),
    },
    pcTextContainer: {
      width: responsiveWidth(25),
      height: responsiveHeight(4),
      // backgroundColor: 'green',
      marginTop: responsiveHeight(1),
    },

    pcWeightItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: responsiveWidth(25),
      height: responsiveHeight(5),
      // backgroundColor: theme.colors.primary,
    },

    pcDiscountBadge: {
      position: 'absolute',
      bottom: 5,
      left: 5,
      backgroundColor: theme.colors.gradient1, // red-ish
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 25,
    },

    pcWeight: {
      backgroundColor: theme.colors.weight,
      paddingVertical: 1,
      marginRight: responsiveWidth(10),
      padding: responsiveWidth(3),
      alignSelf: 'center',
    },

    pcName: {
      paddingLeft: responsiveWidth(1.7),
      width: responsiveWidth(25),
      fontSize: responsiveFontSize(1.7),
    },

    bottomContainer: {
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
    },

    bottomButtonsContainer: {
      marginBottom: 24,
      paddingTop: 20,
      flexDirection: 'row',
      alignItems: 'center',
      width: responsiveWidth(90),
    },

    viewCartBtn: {
      borderWidth: 1,
      borderColor: theme.colors.error,
      borderRadius: 12,
      paddingVertical: responsiveHeight(1.8),
      paddingHorizontal: responsiveWidth(5),
      marginHorizontal: responsiveWidth(2),
      width: responsiveWidth(37),
      alignItems: 'center',
    },
    viewCartText: {
      color: theme.colors.black,
      fontSize: responsiveFontSize(2),
    },
    qtyContainer: {
      flexDirection: 'row',
      backgroundColor: theme.colors.error,
      borderRadius: 12,
      paddingHorizontal: responsiveWidth(3),
      paddingVertical: responsiveHeight(1.6),
      width: responsiveWidth(37),
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    qtyControl: {
      color: theme.colors.primary,
      fontSize: responsiveFontSize(2.5),
      fontWeight: '700',
      marginHorizontal: responsiveWidth(2),
    },
    qtyText: {
      color: theme.colors.primary,
      fontSize: responsiveFontSize(2),
      fontWeight: '600',
    },
  });
};
