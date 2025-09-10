import { useTheme } from '@themes';
import {
  Pixelate,
  responsiveHeight,
  responsiveWidth,
  SCREEN_WIDTH,
} from '@utils';
import { PixelRatio, StyleSheet } from 'react-native';

export const useLocationPermissionModalStyles = () => {
  const { theme } = useTheme();
  return StyleSheet.create({
    backdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0, 0, 0, 0.9)',
    },
    centerWrap: {
      ...StyleSheet.absoluteFillObject,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: responsiveHeight(3),
    },
    card: {
      width: SCREEN_WIDTH / 1.12,
      backgroundColor: theme.colors.primary,
      borderRadius: PixelRatio.roundToNearestPixel(30),
      paddingHorizontal: responsiveWidth(5),
      paddingTop: Pixelate.fontPixel(24),
      paddingBottom: Pixelate.fontPixel(18),
      alignItems: 'center',
    },
    iconWrap: {
      marginBottom: responsiveHeight(2),
    },
    title: {
      fontWeight: '700',
      textAlign: 'center',
      marginTop: responsiveHeight(0.2),
    },
    body: {
      textAlign: 'center',
      marginTop: responsiveHeight(1.4),
    },
    primaryBtn: {
      width: SCREEN_WIDTH / 1.3,
      marginTop: responsiveHeight(2.7),
      borderRadius: Pixelate.fontPixel(45),
    },
    secondary: {
      marginTop: responsiveHeight(2),
    },
  });
};
