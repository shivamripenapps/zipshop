import { useTheme } from '@themes';
import {
  Pixelate,
  responsiveHeight,
  responsiveWidth,
  SCREEN_WIDTH,
} from '@utils';
import { StyleSheet } from 'react-native';

export const useCheckoutStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    main: {
      paddingHorizontal: responsiveWidth(5),
      paddingTop: 20,
    },
    card: {
      backgroundColor: theme.colors.primary,
      borderWidth: 1,
      borderColor: theme.colors.cartSeparator,
      borderRadius: 12,
      padding: Pixelate.fontPixel(16),
      width: SCREEN_WIDTH / 1.11,
      marginTop: responsiveHeight(2),
    },
    header: {
      fontWeight: '600',
      marginBottom: responsiveHeight(1),
    },

    separator: {
      height: 1,
      backgroundColor: theme.colors.cartSeparator,
      marginVertical: responsiveHeight(1.1),
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginVertical: responsiveHeight(0.7),
    },
    
    
    saving: {
      fontSize: Pixelate.fontPixel(13),
      color: theme.colors.discountedPrice,
    },
    netLabel: {
      fontWeight: '600',
    },
    netValue: {
      fontWeight: '700',
    },
    optionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: responsiveHeight(1),
    },
    radioOuter: {
      width: Pixelate.fontPixel(20),
      height: Pixelate.fontPixel(20),
      borderRadius: '50%',
      borderWidth: 2,
      borderColor: theme.colors.denary,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: responsiveWidth(2),
    },
    radioInner: {
      width: Pixelate.fontPixel(10),
      height: Pixelate.fontPixel(10),
      borderRadius: '50%',
      backgroundColor: theme.colors.textMain,
    },

    deliveryContainer: {
      marginTop: responsiveHeight(2),
      width: SCREEN_WIDTH / 1.11,
    },

    // Address
    addressCard: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      backgroundColor: theme.colors.primary,
      padding: 16,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: theme.colors.cartSeparator,
      marginBottom: responsiveHeight(1.5),
    },
    addressSelected: {
      borderColor: theme.colors.textMain,
    },
    addressRadio: {
      flex: 1,
    },
    addressTitle: {
      fontWeight: '600',
      marginBottom: responsiveHeight(0.5),
    },

    //wallet

    walletRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: theme.colors.primary,
      padding: 14,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: theme.colors.cartSeparator,
      width: SCREEN_WIDTH / 1.11,
    },

    walletIcon: {
      width: SCREEN_WIDTH / 9,
      height: SCREEN_WIDTH / 9,
      borderRadius: Pixelate.fontPixel(10),
      backgroundColor: theme.colors.borderColor1,
      justifyContent: 'center',
      alignItems: 'center',
    },

    walletAmount: {
      flex: 1,
      fontWeight: '600',
      marginLeft: responsiveWidth(2),
    },

    checkboxOuter: {
      width: Pixelate.fontPixel(20),
      height: Pixelate.fontPixel(20),
      borderRadius: Pixelate.fontPixel(5),
      borderWidth: 2,
      borderColor: theme.colors.denary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    walletAmountSelected: {
      borderColor: theme.colors.textMain,
    },
    checkboxInner: {
      width: Pixelate.fontPixel(10),
      height: Pixelate.fontPixel(10),
      borderRadius: Pixelate.fontPixel(2),
      backgroundColor: theme.colors.textMain,
    },

    toggle: {
      marginTop: responsiveHeight(1.5),
    },
    toggleText: {
      fontWeight: '600',
    },
    toggleIcon: {
      marginLeft: responsiveWidth(2),
    },
  });
};
