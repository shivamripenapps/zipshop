import { useTheme } from '@themes';
import {
  Pixelate,
  responsiveHeight,
  responsiveWidth,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
} from '@utils';
import { StyleSheet } from 'react-native';

export const useMyCartStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    main: {
      paddingHorizontal: responsiveWidth(2),
      overflow: 'hidden',
    },
    firstCart: {
      marginTop: responsiveHeight(1),
    },
    cartSeparator: {
      height: 1,
      width: SCREEN_WIDTH / 1.11,
      backgroundColor: theme.colors.borderColor1,
      marginVertical: responsiveHeight(1),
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
      fontSize: Pixelate.fontPixel(16),
      fontWeight: '600',
      color: theme.colors.textMain,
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
    label: {
      fontSize: Pixelate.fontPixel(13),
      color: theme.colors.productDescription,
    },
    value: {
      fontSize: Pixelate.fontPixel(13),
      color: theme.colors.textMain,
    },
    saving: {
      fontSize: Pixelate.fontPixel(13),
      color: theme.colors.discountedPrice,
    },
    netLabel: {
      fontSize: Pixelate.fontPixel(14),
      fontWeight: '600',
      color: theme.colors.textMain,
    },
    netValue: {
      fontSize: Pixelate.fontPixel(14),
      fontWeight: '700',
      color: theme.colors.textMain,
    },
  });
};
