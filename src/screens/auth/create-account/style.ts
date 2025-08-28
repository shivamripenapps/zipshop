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

export const CreateAccountStyles = () => {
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
    mobileContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: SCREEN_WIDTH / 1.15,
      paddingHorizontal: responsiveWidth(1),
      marginTop: responsiveHeight(3.2),
    },

    dropdown: {
      height: responsiveHeight(6.5),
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
      height: responsiveHeight(6.5),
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
