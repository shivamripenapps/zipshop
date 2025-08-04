import { Platform, StyleSheet } from 'react-native';
import { useTheme } from '@themes';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from '@utils';
import * as Fonts from '@fonts';

export const useStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: responsiveHeight(2),
      gap: 10,
      paddingHorizontal: 20,
    },
    linearGradient: {
      borderRadius: responsiveWidth(3),
      flex: 1,
      height: responsiveHeight(8),
      justifyContent: 'center',
      alignItems: 'center',
      // marginRight: responsiveWidth(1.5),
      borderWidth: 1,
      borderColor: '#E5E5E5',
      // marginHorizontal: 10
    },
    innerContainer: {
      backgroundColor: theme.colors.primary,
      borderRadius: responsiveWidth(2.4),
      width: '93%', // Slightly smaller than gradient
      height: '93%',
      justifyContent: 'center',
      alignItems: 'center',

      // ...Platform.select({
      //   ios: {
      //     shadowColor: theme.colors.primary,
      //     shadowOffset: {
      //       width: 0,
      //       height: 9,
      //     },
      //     shadowOpacity: 0.1,
      //     shadowRadius: 20,
      //   },
      //   android: {
      //     elevation: 2,
      //   },
      // }),
    },
    inputText: {
      fontSize: responsiveFontSize(2.7),
      fontFamily: Fonts.VelaSans_Bold,
      textAlign: 'center',
      color: theme.colors.secondary,
      width: '100%',
    },
  });
};
