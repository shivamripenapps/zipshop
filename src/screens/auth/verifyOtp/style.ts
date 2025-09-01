import { Platform, StyleSheet } from 'react-native';
import { useTheme } from '@themes';
import {
  responsiveHeight,
  responsiveWidth,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
  Pixelate,
  responsiveFontSize,
} from '@utils';

export const VerifyOtpStyles = () => {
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

    borderLine: {
      borderWidth: 1,
      borderColor: theme.colors.borderLine1,
      width: '100%',
      marginTop: responsiveHeight(2),
    },
    gradientBorderLine: {
      borderWidth: 1,
      width: '50%',
      alignSelf: 'flex-start',
    },
    heading: {
      //   fontSize: responsiveFontSize(3.9),
      fontSize: Pixelate.fontPixel(30),
      fontWeight: 'bold',
      marginTop: responsiveHeight(2.7),
      alignSelf: 'flex-start',
      color: theme.colors.textMain,
    },
    otpInputContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: responsiveHeight(3),
      width: '100%',
      alignSelf: 'center',
    },
    gradientBox: {
      height: responsiveHeight(6),
      width: responsiveWidth(11),
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },

    otpInput: {
      height: responsiveHeight(5.7),
      width: responsiveWidth(10.5),
      fontSize: responsiveFontSize(2.1),
      padding: 0,
      textAlign: 'center',
      borderWidth: 1,
      borderColor: theme.colors.optinput,
      borderRadius: 8,
      fontWeight: 'bold',
      backgroundColor: theme.colors.primary,
    },

    text: {
      fontSize: responsiveFontSize(2.1),
      marginTop: responsiveHeight(1.5),
      alignItems: 'flex-start',
      color: theme.colors.textMain,
      width: '100%',
    },
    boldPhone: {
      fontWeight: 'bold',
    },
    button: {
      fontWeight: 600,
      marginTop: responsiveHeight(3.5),
      borderRadius: 27,
    },
  });
};
