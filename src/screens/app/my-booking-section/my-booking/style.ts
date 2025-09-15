import { useTheme } from '@themes';
import { responsiveWidth, SCREEN_WIDTH, responsiveHeight } from '@utils';
import { StyleSheet } from 'react-native';

export const useMyBookingsStyles = () => {
  const { theme } = useTheme();
  return StyleSheet.create({
    main: {
      paddingHorizontal: responsiveWidth(2),
    },
    container: {
      alignItems: 'center',
      backgroundColor: theme.colors.primary,
      height: SCREEN_WIDTH / 5,
      paddingVertical: responsiveHeight(2),
    },
    tab: {
      borderRadius: 25,
      marginHorizontal: 5,
      width: SCREEN_WIDTH / 3.5,
      height: 45,
      justifyContent: 'center',
    },
    activeTab: {
      backgroundColor: theme.colors.wishlist,
    },
    inactiveTab: {
      borderWidth: 1,
      borderColor: theme.colors.grey3,
      backgroundColor: theme.colors.transparent0,
    },
    tabText: {
      textAlign: 'center',
    },
    activeTabText: {
      color: theme.colors.primary,
    },
    inactiveTabText: {
      color: theme.colors.productDescription,
    },
  });
};
