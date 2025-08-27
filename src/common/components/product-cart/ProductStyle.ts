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

    pcPriceSection: {
      flexDirection: 'row',
      alignItems: 'center',
      //   marginTop: responsiveHeight(1.5),
      padding: responsiveWidth(0.5),
    },

    pcPrice: {
      padding: responsiveWidth(2),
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

    // pcImageOverlay: {
    //   position: 'absolute',
    //   right: 1,
    //   width: responsiveWidth(10),
    //   height: responsiveWidth(10),
    //   justifyContent: 'center',
    //   alignItems: 'center',
    //   backgroundColor: theme.colors.wishlist,
    //   borderRadius: responsiveWidth(5),
    // },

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

    pcImageOverlay: {
      position: 'absolute',
      top: 10,
      right: 10,
      width: 32,
      height: 32,
      borderRadius: 16, // makes it a perfect circle
      backgroundColor: theme.colors.wishlist, // or use your theme color
      justifyContent: 'center',
      alignItems: 'center',
      // zIndex: 10,
    },
    heartBackground: {},

    pcHeart: {
      width: '100%',
      height: '100%',
      resizeMode: 'cover',
      color: theme.colors.primary,
      position: 'absolute',
    },

    // heartBackground: {
    //   width: 30,
    //   height: 30,
    //   borderRadius: 15,
    //   // backgroundColor: 'yellow',
    //   justifyContent: 'center',
    //   alignItems: 'center',
    // },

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
      backgroundColor: theme.colors.discountedPrice, // red-ish
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 25,
    },

    pcWeight: {
      backgroundColor: theme.colors.weight,
      paddingVertical: 1,
      marginRight: responsiveWidth(10),
      //   padding: responsiveWidth(3),
      textAlign: 'center',
    },

    pcName: {
      paddingLeft: responsiveWidth(2),
      marginLeft: responsiveWidth(0.5),
      fontSize: responsiveFontSize(1.7),
    },
  });
};
