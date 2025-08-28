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

export const AddAddressStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    main: {
      fontFamily: 'Poppins',
      alignItems: 'center',
      paddingHorizontal: responsiveWidth(5),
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
    heading: {
      fontSize: responsiveFontSize(3),
      fontWeight: 'bold',
      marginTop: responsiveHeight(4),
    },
    subHeading: {
      fontSize: responsiveFontSize(2.1),
      width: responsiveWidth(80),
      marginTop: responsiveHeight(1),
      fontWeight: 500,
      textAlign: 'center',
      color: theme.colors.subheading,
    },
    input: {
      borderRadius: 12,
      marginTop: responsiveHeight(5),
      width: responsiveWidth(85),
      height: responsiveHeight(6.5),
    },
    inputTitle: {
      fontSize: responsiveFontSize(2.1),
    },
    addressDropdown: {
      width: responsiveWidth(85),
      height: responsiveHeight(6.5),
      fontSize: responsiveFontSize(2.1),
      borderWidth: 1,
      borderColor: theme.colors.optinput,
      borderRadius: 10,
      paddingLeft: Pixelate.pixelSizeHorizontal(10),
      paddingRight: Pixelate.pixelSizeHorizontal(10),
      marginTop: responsiveHeight(3.5),
      fontWeight: 'bold',
    },
    button: {
      backgroundColor: theme.colors.text1,
      opacity: 0.4,
      height: responsiveHeight(6),
      borderRadius: 12,
      marginTop: responsiveHeight(5),
    },
  });
};
