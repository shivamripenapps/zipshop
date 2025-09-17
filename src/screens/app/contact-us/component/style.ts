import { useTheme } from '@themes';
import {
  Pixelate,
  responsiveFontSize,
  responsiveHeight,
  SCREEN_WIDTH,
} from '@utils';
import { StyleSheet } from 'react-native';

export const useContactUsStyles = () => {
  const { theme } = useTheme();
  return StyleSheet.create({
    card: {
      backgroundColor: theme.colors.primary,
      borderWidth: 1,
      borderColor: theme.colors.profile,
      borderRadius: Pixelate.fontPixel(16),
      width: SCREEN_WIDTH / 1.12,
      padding: responsiveFontSize(2),
      marginTop: responsiveHeight(2),
    },
    title: {
      fontWeight: '500',
      letterSpacing: -1,
      marginBottom: responsiveHeight(1),
    },
    separator: {
      height: 1,
      backgroundColor: theme.colors.cartSeparator,
      marginVertical: responsiveHeight(1),
    },
    label: {
      marginTop: responsiveHeight(0.5),
    },
    link: {
      marginTop: responsiveHeight(0.5),
      marginBottom: responsiveHeight(1),
    },
    info: {
      marginTop: responsiveHeight(0.5),
    },
  });
};
