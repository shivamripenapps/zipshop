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

export const useAuthStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    // Login...

    container: {
      alignItems: 'center',
    },
    heading: {
      textAlign: 'center',
      color: theme.colors.text1,
      marginTop: responsiveHeight(10),
    },

    subtext: {
      fontWeight: '400',
      fontSize: 16,
      lineHeight: 25,
      letterSpacing: -0.23,
      textAlign: 'center',
      color: theme.colors.subtext,
      marginTop: responsiveHeight(3),
    },

    gradientheading: {
      marginTop: responsiveHeight(12),
    },

    inputContainer: {
      marginTop: responsiveHeight(3),
      width: SCREEN_WIDTH / 1.12,
    },

    arrow_btn: {
      position: 'absolute',
      left: 3,
    },

    inputContainer1: {
      marginTop: responsiveHeight(1),
      width: SCREEN_WIDTH / 1.12,
    },
    bottomLine: {
      position: 'absolute',
      top: responsiveHeight(75),
      flexDirection: 'row',
      justifyContent: 'center',
    },

    backbtn: {
      backgroundColor: theme.colors.text1,
    },

    //forget password link
    forget: {
      color: theme.colors.text1,
      alignSelf: 'flex-end',
      fontWeight: 200,
      fontSize: 16,
      lineHeight: 25,
      textDecorationLine: 'underline',
      marginTop: responsiveHeight(1),
      marginLeft: responsiveWidth(55),
    },

    button: {
      backgroundColor: theme.colors.text1,
      opacity: 0.4,
      width: SCREEN_WIDTH / 1.12,
      height: responsiveHeight(6),
      columnGap: 10,
      borderRadius: 27,
      marginTop: responsiveHeight(5),
    },

    pass_arrow: {
      flexDirection: 'row',
      // alignItems: 'center',
      justifyContent: 'center',
      marginTop: responsiveHeight(11),
      width: '100%',
      gap: 65,
      // paddingHorizontal: 30,
    },

    text: {
      fontWeight: 'bold',
      // fontFamily: 'Poppins_600SemiBold',
      fontSize: 25,
      lineHeight: 40,
      letterSpacing: -0.23,
      // textAlign: 'center',
      marginTop: responsiveHeight(5),
    },

    account: {
      flexDirection: 'row',
      color: theme.colors.account,
      alignSelf: 'center',
      fontSize: 16,
      marginTop: responsiveHeight(16),
    },

    signup_link: {
      color: theme.colors.text1,
      alignSelf: 'center',
      fontWeight: 'bold',
      fontSize: 16,
      marginTop: responsiveHeight(16),
    },

    // forget password
    pass_recovery: {
      fontSize: responsiveFontSize(2),
      fontWeight: 'bold',
    },

    forget_heading: {
      fontWeight: 'bold',
      fontSize: 25,
      lineHeight: 40,
      letterSpacing: -0.23,
      textAlign: 'center',
      marginTop: responsiveHeight(5),
      alignItems: 'center',
    },
    forget_subheading: {
      fontWeight: '400',
      fontSize: 16,
      lineHeight: 25,
      letterSpacing: -0.23,
      textAlign: 'center',
      color: theme.colors.subtext,
      marginTop: responsiveHeight(1),
    },

    //home screen
    search: {
      marginTop: responsiveHeight(2),
      borderRadius: 30,
      width: SCREEN_WIDTH / 1.1,
      marginBottom: responsiveHeight(1),
    },

    zip_heading: {
      fontWeight: 'bold',
      fontSize: 25,
    },

    bottom: {
      position: 'absolute',
      flexDirection: 'row',
      justifyContent: 'space-around',
      // height: 90,
      alignContent: 'center',
      alignItems: 'center',
      gap: 20,
    },
  });
};
