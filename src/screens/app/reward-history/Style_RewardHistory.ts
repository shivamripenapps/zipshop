import { Platform, StyleSheet } from 'react-native';
import { useTheme } from '@themes';
import { responsiveHeight, responsiveWidth, SCREEN_WIDTH } from '@utils';

export const RewardHistoryStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    box: {},
    container: {
      flexDirection: 'row',
      marginTop: responsiveHeight(2),
      width: SCREEN_WIDTH / 1.12,
    },

    iconback: {
      width: responsiveWidth(10),
      height: responsiveWidth(10),
      borderRadius: responsiveWidth(5),
      backgroundColor: theme.colors.wishlist,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: responsiveWidth(5),
    },
    line: {
      width: '80%',
      height: 1,
      marginLeft: responsiveWidth(10),
      backgroundColor: theme.colors.borderColor1,
    },
    label: {
      flexDirection: 'column',
      marginBottom: responsiveWidth(3),
    },
  });
};
