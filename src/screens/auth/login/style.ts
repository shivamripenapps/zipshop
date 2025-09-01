import { StyleSheet } from 'react-native';
import { useTheme } from '@themes';
import {
  responsiveHeight,
  responsiveWidth,
  Pixelate,
  responsiveFontSize,
  SCREEN_WIDTH,
} from '@utils';

export const useLoginStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    main: {
      paddingHorizontal: responsiveWidth(5),
    },
    gradientLogo: {
      marginTop: responsiveHeight(8),
    },
    borderLine: {
      borderWidth: 1,
      borderColor: theme.colors.borderLine1,
      width: '100%',
      marginTop: responsiveHeight(2),
    },
    heading: {
      //   fontSize: responsiveFontSize(3.9),
      fontSize: Pixelate.fontPixel(28),
      fontWeight: 'bold',
      marginTop: responsiveHeight(2.7),
      alignSelf: 'flex-start',
      color: theme.colors.textMain,
    },

    input: {
      //borderRadius: 12,
      marginTop: responsiveHeight(3),
      //   width: '100%',
      //   height: 58,
    },
    inputTitle: {
      fontSize: responsiveFontSize(2.1),
    },

    button: {
      fontWeight: 600,
      marginTop: responsiveHeight(3.5),
      borderRadius: 27,
    },
  });
};
