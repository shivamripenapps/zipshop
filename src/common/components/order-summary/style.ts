import { useTheme } from '@themes';
import {
  Pixelate,
  responsiveHeight,
  responsiveWidth,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
} from '@utils';
import { StyleSheet } from 'react-native';

export const useOrderSummaryStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    card: {
      backgroundColor: theme.colors.primary,
      borderWidth: 1,
      borderColor: theme.colors.cartSeparator,
      borderRadius: 12,
      padding: 16,
      width: SCREEN_WIDTH / 1.11,
      marginVertical: responsiveHeight(2),
    },
    header: {
      fontWeight: '700',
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
    netValue: {
      fontWeight: '600',
    },
  });
};
