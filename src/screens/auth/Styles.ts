import { Platform, StyleSheet } from 'react-native';
import { useTheme } from '@themes';
import {
  responsiveHeight,
  responsiveWidth,
  SCREEN_WIDTH,
  SCREEN_HEIGHT,
  responsiveFontSize,
  Pixelate,
} from '@utils';

export const useAuthStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    // SignUp Screen Styles
    main: {
      fontFamily: 'Poppins',
      alignItems: 'center',
      paddingHorizontal: responsiveWidth(5),
    },
    gradientLogo: {
      marginTop: responsiveHeight(12),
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

    input: {
      borderRadius: 12,
      marginTop: responsiveHeight(5),
      width: responsiveWidth(85),
    },
    inputTitle: {
      fontSize: responsiveFontSize(2.1),
    },
    checkboxContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: responsiveHeight(3),
      height: responsiveHeight(10),
    },

    normalText: {
      fontSize: responsiveFontSize(2.1),
      color: theme.colors.black,
    },
    linkText: {
      textDecorationLine: 'underline',
      color: theme.colors.logoHeading,
    },
    button: {
      fontWeight: 600,
      marginTop: responsiveHeight(5),
      // width: SCREEN_WIDTH / 1.2,
    },

    alreadyAccount: {
      position: 'absolute',
      top: responsiveHeight(90),
      flexDirection: 'row',
      justifyContent: 'center',
    },
    account: {
      flexDirection: 'row',
      color: theme.colors.grey1,
      alignSelf: 'center',
      fontSize: responsiveFontSize(2),
    },
    login_link: {
      color: theme.colors.logoHeading,
      alignSelf: 'center',
      fontWeight: 'bold',
      fontSize: responsiveFontSize(2),
    },

    checkbox: {
      width: Pixelate.fontPixel(20),
      height: Pixelate.fontPixel(20),
      borderWidth: 2,
      borderColor: theme.colors.grey1,
      borderRadius: 4,
      marginRight: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    checkedBox: {
      backgroundColor: theme.colors.logoHeading,
      borderColor: 'transparent',
    },
    checkmark: {
      color: theme.colors.primary,
      fontSize: responsiveFontSize(1.3),
    },

    // Verify Otp Screen Styles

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
      height: responsiveHeight(6),
      width: responsiveWidth(11),
      fontSize: responsiveFontSize(2.1),
      textAlign: 'center',
      borderWidth: 1,
      borderColor: theme.colors.optinput,
      borderRadius: 10,
      fontWeight: 'bold',
    },

    otpTimerContainer: {
      flexDirection: 'row',
      width: responsiveWidth(80),
      justifyContent: 'space-between',
      marginTop: 50,
    },

    // Create Password

    subHeading: {
      fontSize: responsiveFontSize(2.1),
      width: responsiveWidth(80),
      marginTop: responsiveHeight(1),
      fontWeight: 500,
      textAlign: 'center',
      color: theme.colors.subheading,
    },

    //Create Account

    mobileContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: SCREEN_WIDTH / 1.15,
      paddingHorizontal: responsiveWidth(1),
      marginTop: responsiveHeight(3.2),
    },

    dropdown: {
      height: responsiveHeight(6),
      paddingHorizontal: Pixelate.pixelSizeHorizontal(4),
      width: responsiveWidth(Platform.OS === 'ios' ? 27 : 28),
      fontSize: responsiveFontSize(2.1),
      borderWidth: 1,
      borderColor: theme.colors.optinput,
      borderRadius: 10,
    },
    phoneinput: {
      flex: 1,
      marginLeft: responsiveWidth(2),
    },

    //Add Address Styles

    addressDropdown: {
      width: responsiveWidth(85),
      height: responsiveHeight(6),
      fontSize: responsiveFontSize(2.1),
      borderWidth: 1,
      borderColor: theme.colors.optinput,
      borderRadius: 10,
      paddingLeft: Pixelate.pixelSizeHorizontal(10),
      paddingRight: Pixelate.pixelSizeHorizontal(10),
      marginTop: responsiveHeight(3.5),
      fontWeight: 'bold',
    },
  });
};
