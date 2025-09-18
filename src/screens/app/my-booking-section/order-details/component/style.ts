import { responsiveHeight, responsiveWidth, SCREEN_WIDTH } from '@utils';
import { Platform, StyleSheet } from 'react-native';
import { useTheme } from '@themes';

export const useOrderProductStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    main: {
      flexDirection: 'row',
      width: SCREEN_WIDTH / 1.4,
      marginVertical: 5,
      alignItems: 'center',
    },
    productImageContainer: {
      width: 70,
      height: 70,
      borderRadius: 15,
      marginRight: 15,
      backgroundColor: theme.colors.productcard,
      justifyContent: 'center',
      alignItems: 'center',
    },
    textContainer: {
      flexDirection: 'column',
      width: SCREEN_WIDTH / 2,
      paddingVertical: 3,
    },
    weight: {
      marginTop: 5,
    },
    checkboxContainer: {
      width: 22,
      height: 22,
      borderRadius: '50%',
      // backgroundColor: theme.colors.gradient1,
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
      right: -40,
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.grey2,
      borderWidth: 1,
    },
    checked: {
      backgroundColor: theme.colors.gradient1,
      width: 22,
      height: 22,
      borderRadius: '50%',
    },
  });
};
