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
      fontFamily: 'Poppins',
      alignItems: 'center',
      paddingHorizontal: responsiveWidth(5),
    },
    heading: {
      fontSize: responsiveFontSize(3),
      fontWeight: 'bold',
      marginTop: responsiveHeight(4),
    },
    text: {
      fontSize: responsiveFontSize(2.1),
      width: responsiveWidth(70),
      marginTop: responsiveHeight(1),
      fontWeight: 500,
      textAlign: 'center',
      color: theme.colors.subheading,
    },
    linkText: {
      textDecorationLine: 'underline',
      color: theme.colors.logoHeading,
    },
    button: {
      backgroundColor: theme.colors.text1,
      opacity: 0.4,
      height: responsiveHeight(6),
      borderRadius: 12,
      marginTop: responsiveHeight(5),
    },
    headerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      width: SCREEN_WIDTH,
      marginTop: responsiveHeight(11),
    },
    backButton: {
      position: 'absolute',
      left: 25,
      width: 40,
      height: 40,
      alignItems: 'flex-start',
      justifyContent: 'center',
    },

    otpInputContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: responsiveHeight(3),
      width: responsiveWidth(85),
      alignSelf: 'center',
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
    gradientBox: {
      height: responsiveHeight(6),
      width: responsiveWidth(11),
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },

    otpTimerContainer: {
      flexDirection: 'row',
      width: responsiveWidth(85),
      justifyContent: 'space-between',
      marginTop: 50,
    },
  });
};
