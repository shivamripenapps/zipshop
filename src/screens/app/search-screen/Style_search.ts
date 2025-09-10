import { StyleSheet } from 'react-native';
import { useTheme } from '@themes';
import { responsiveHeight, responsiveWidth, SCREEN_WIDTH } from '@utils';

export const useSearchStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    searchContainer: {
      alignSelf: 'center',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: theme.colors.primary,
      //backgroundColor: 'red',
      height: responsiveHeight(5),
      width: SCREEN_WIDTH / 1.12,
      borderRadius: 10,
      shadowColor: theme.colors.black,
      shadowOpacity: 0.1,
      shadowOffset: { width: 0, height: 2 },
      shadowRadius: 4,
      elevation: 5,
      marginBottom: responsiveHeight(1),
      marginTop: responsiveHeight(-2),
    },
    searchInput: {
      backgroundColor: theme.colors.transparent0,
      paddingLeft: responsiveWidth(5),
      //width: SCREEN_WIDTH / 1.1,
      flex: 1,
      height: responsiveHeight(4),
      marginLeft: 0,
    },
    gradient_border: {
      height: responsiveHeight(10),
      justifyContent: 'center',
      width: SCREEN_WIDTH,
    },
    arrow_left: {
      marginLeft: 10,
    },
  });
};
