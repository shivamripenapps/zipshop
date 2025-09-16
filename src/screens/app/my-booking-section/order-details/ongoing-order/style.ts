import { useTheme } from '@themes';
import { responsiveWidth, SCREEN_WIDTH, responsiveHeight } from '@utils';
import { Platform, StyleSheet } from 'react-native';

export const useOngoingDetailsStyles = () => {
  const { theme } = useTheme();
  return StyleSheet.create({
    header: {
      width: SCREEN_WIDTH,
      height: 50,
      backgroundColor: '#172839',
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 5,
    },

    container1: {
      width: SCREEN_WIDTH / 1.12,
      marginVertical: responsiveHeight(2),
      borderBottomWidth: 1,
      borderBlockColor: theme.colors.profile,
      paddingBottom: 5,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },

    value: {
      fontWeight: Platform.OS === 'ios' ? '500' : '700',
    },

    paidBadge: {
      backgroundColor: theme.colors.sickGreenLessOpacity,
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 4,
    },
    paidText: {
      fontWeight: '500',
    },
    // njkmljkj jn
    container2: {
      width: SCREEN_WIDTH / 1.12,
      marginVertical: responsiveHeight(2),
      height: 400,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: theme.colors.profile,
      padding: 15,
    },
    title: {
      fontWeight: Platform.OS === 'ios' ? '500' : '700',
    },
    separator: {
      height: 1,
      backgroundColor: theme.colors.profile,
      marginVertical: 15,
    },
  });
};
