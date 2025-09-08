import { Platform, StyleSheet } from 'react-native';
import { useTheme } from '@themes';
import {
  responsiveHeight,
  responsiveWidth,
  SCREEN_WIDTH,
  responsiveFontSize,
  UtilsFunc,
} from '@utils';

export const ReferEarnStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    container: {
      flex: 1,
      width: '100%',
      height: responsiveHeight(16),
    },
    content: {
      marginTop: responsiveHeight(2),
      height: responsiveHeight(8),
      marginLeft: responsiveWidth(5),
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: SCREEN_WIDTH / 1.12,
      //   backgroundColor: 'red',
    },
    referContainer: {
      alignSelf: 'center',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: theme.colors.primary,
      // backgroundColor: 'red',
      height: responsiveHeight(8),
      width: SCREEN_WIDTH / 1.12,
      borderRadius: 10,
      shadowColor: theme.colors.black,
      shadowOpacity: 0.1,
      shadowOffset: { width: 0, height: 5 },
      shadowRadius: 4,
      elevation: 5,
      //   marginBottom: responsiveHeight(1),
      marginTop: responsiveHeight(-4.5),
    },
    referDisplay: {
      backgroundColor: theme.colors.transparent0,
      paddingLeft: responsiveWidth(5),
      width: SCREEN_WIDTH / 1.1,
      height: responsiveHeight(1),
      marginLeft: 0,
    },
    moneyContainer: {
      //   marginHorizontal: responsiveWidth(5),
      flexDirection: 'row',
      paddingHorizontal: responsiveWidth(5),
    },
    linear: {
      width: responsiveWidth(10),
      height: responsiveWidth(10),
      borderRadius: responsiveWidth(5),
      backgroundColor: theme.colors.transparent0,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: responsiveWidth(35),
    },
    container2: {
      marginVertical: responsiveHeight(3),
      //   backgroundColor: 'skyblue',
      width: SCREEN_WIDTH / 1.12,
      alignItems: 'center',
      justifyContent: 'center',
    },
    gradient_container: {
      width: SCREEN_WIDTH / 1.12,
      marginTop: responsiveHeight(1.5),
      marginBottom: responsiveHeight(3),
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: responsiveWidth(0.5),
      borderRadius: 10,
    },

    line: {
      marginVertical: responsiveHeight(4),
      width: 2,
      height: responsiveHeight(5),
      backgroundColor: theme.colors.line,
    },
    button: {
      width: responsiveWidth(90),
      height: responsiveHeight(5.5),
      backgroundColor: theme.colors.button,
      borderRadius: 12,
    },
    buttonText: {
      marginVertical: responsiveHeight(1.5),
      marginHorizontal: responsiveWidth(32),
    },
    referralCodeBox: {
      alignItems: 'center',
      width: '100%',
      //   backgroundColor: 'red',
      //   width: SCREEN_WIDTH / 2.2,
    },
    codeBox: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-evenly',
      marginVertical: responsiveHeight(2),
      borderWidth: 1,
      borderStyle: 'dashed',
      flex: 1,
      width: '40%',
      height: responsiveHeight(5),
      //   paddingVertical: responsiveHeight(2),
    },
  
  });
};
