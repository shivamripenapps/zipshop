import { StyleSheet } from 'react-native';
import { useTheme } from '@themes';
import {
  responsiveHeight,
  responsiveWidth,
  Pixelate,
  responsiveFontSize,
  SCREEN_WIDTH,
} from '@utils';

export const useCreateAccountStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    main: {
      paddingHorizontal: responsiveWidth(5),
    },
    headerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      width: SCREEN_WIDTH,
      marginTop: responsiveHeight(8),
    },
    backButton: {
      position: 'absolute',
      left: 25,
      width: 40,
      height: 40,
      alignItems: 'flex-start',
      justifyContent: 'center',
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
      marginTop: responsiveHeight(2.5),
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
