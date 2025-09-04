import { StyleSheet } from 'react-native';
import { useTheme } from '@themes';
import {
  responsiveHeight,
  responsiveWidth,
  Pixelate,
  responsiveFontSize,
} from '@utils';

export const SignUpStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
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
      height: responsiveHeight(6),
    },
    inputTitle: {
      fontSize: responsiveFontSize(2.1),
    },

    normalText: {
      fontSize: responsiveFontSize(2),
      color: theme.colors.black,
    },
    linkText: {
      fontSize: responsiveFontSize(2),
      textDecorationLine: 'underline',
      color: theme.colors.upload_button,
    },
    button: {
      fontWeight: 600,
      marginTop: responsiveHeight(5),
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
      marginBottom: responsiveHeight(16),
    },
    login_link: {
      color: theme.colors.upload_button,
      alignSelf: 'center',
      fontWeight: 'bold',
      fontSize: responsiveFontSize(2),
      marginBottom: responsiveHeight(16),
    },

    checkboxContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: responsiveHeight(3),
      height: responsiveHeight(10),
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
      backgroundColor: theme.colors.gradient1,
      borderColor: 'transparent',
    },
    checkmark: {
      color: theme.colors.primary,
      fontSize: responsiveFontSize(1.5),
    },
    gradientCheckbox: {
      width: Pixelate.fontPixel(20),
      height: Pixelate.fontPixel(20),
      borderRadius: 4,
      marginRight: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
};
