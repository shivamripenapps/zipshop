import { useTheme } from '@themes';
import { responsiveHeight, responsiveWidth, SCREEN_WIDTH } from '@utils';
import { StyleSheet } from 'react-native';

export const WalletStyle = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    container: {
      width: '100%',
      height: responsiveHeight(7),
    },
    reward: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginVertical: responsiveHeight(1),
      width: SCREEN_WIDTH / 1.12,
      paddingHorizontal: responsiveWidth(2),
      paddingBottom: responsiveHeight(2),
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.grey2,
    },
    balanceContainer: {
      alignSelf: 'center',
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.primary,
      height: responsiveHeight(11),
      width: SCREEN_WIDTH / 1.12,
      borderRadius: 10,
      shadowColor: theme.colors.black,
      shadowOpacity: 0.1,
      shadowOffset: { width: 0, height: 5 },
      shadowRadius: 4,
      elevation: 5,
      marginTop: responsiveHeight(-4.5),
      paddingHorizontal: responsiveWidth(5),
      paddingVertical: responsiveHeight(4),
    },
    balance: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
    },
    statement: {
      width: SCREEN_WIDTH / 1.12,
      marginHorizontal: responsiveWidth(5),
    },

    statement_text: {
      marginTop: responsiveHeight(3),
    },
    iconbackground: {
      width: responsiveWidth(10),
      height: responsiveWidth(10),
      borderRadius: responsiveWidth(5),
      backgroundColor: theme.colors.profile,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
    },
    money: {
      fontWeight: 'bold',
    },
    dropdownContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: theme.colors.dropdownborder,
      borderRadius: 25,
      paddingHorizontal: 15,
      paddingVertical: 12,
      marginTop: responsiveHeight(2),
      width: SCREEN_WIDTH / 1.12,
    },

    available_balance: {
      flexDirection: 'column',
      marginLeft: 10,
    },
    available_text: {
      marginTop: responsiveHeight(1.3),
    },

    available_price: {
      marginTop: responsiveHeight(0.3),
    },
    icon_label: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 15,
    },
    line: {
      width: SCREEN_WIDTH / 1.12,
      height: 1,
      backgroundColor: theme.colors.borderColor1,
      marginHorizontal: responsiveWidth(13),
      marginVertical: responsiveHeight(1),
    },
  });
};
