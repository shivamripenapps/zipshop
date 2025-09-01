import { Pixelate, SCREEN_WIDTH, responsiveHeight } from '@utils';
import { StyleSheet } from 'react-native';
import { useTheme } from '@themes';

export const useAppBottomStyles = () => {
  const { theme } = useTheme();
  return StyleSheet.create({
    bottomContainer: {
      width: SCREEN_WIDTH / 1.3,
      position: 'absolute',
      top: responsiveHeight(88),
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
    },
    normalText: {
      fontSize: Pixelate.fontPixel(14),
      color: theme.colors.black,
      //   marginBottom: responsiveHeight(16),
    },
    linkText: {
      fontSize: Pixelate.fontPixel(14),
      textDecorationLine: 'underline',
      color: theme.colors.gradient1,
      //   marginBottom: responsiveHeight(16),
    },
  });
};
