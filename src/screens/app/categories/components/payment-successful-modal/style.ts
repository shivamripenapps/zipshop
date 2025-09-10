import { useTheme } from '@themes';
import {
  Pixelate,
  responsiveHeight,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
} from '@utils';
import { StyleSheet } from 'react-native';

export const usePaymentSuccessModalStyles = () => {
  const { theme } = useTheme();
  return StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    blur: {
      ...StyleSheet.absoluteFillObject,
    },
    dimOverlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0,0,0,0.35)',
    },
    iconContainer: {
      backgroundColor: theme.colors.primary,
      width: SCREEN_WIDTH / 4,
      height: SCREEN_WIDTH / 4,
      borderRadius: '50%',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 2,
      marginBottom: responsiveHeight(-5.5),
    },
    iconBackground: {
      backgroundColor: theme.colors.success,
      width: SCREEN_WIDTH / 6.5,
      height: SCREEN_WIDTH / 6.5,
      borderRadius: '50%',
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalBox: {
      width: SCREEN_WIDTH / 1.25,
      height: SCREEN_HEIGHT / 4,
      backgroundColor: theme.colors.primary,
      borderRadius: Pixelate.fontPixel(20),
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1,
    },

    title: {
      fontWeight: 'bold',
    },
    subtitle: {
      marginTop: responsiveHeight(1),
      marginBottom: responsiveHeight(2.5),
      textAlign: 'center',
    },
    okButton: {
      borderRadius: Pixelate.fontPixel(30),
      fontWeight: 'bold',
    },
  });
};
