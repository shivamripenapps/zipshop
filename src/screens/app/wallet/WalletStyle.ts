import { useTheme } from '@themes';
import { responsiveHeight, responsiveWidth, SCREEN_WIDTH } from '@utils';
import { StyleSheet } from 'react-native';

export const WalletStyle = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    container: {
      flex: 1,
      width: '100%',
      height: responsiveHeight(9),
    },
    balanceContainer: {
      alignSelf: 'center',
      flexDirection: 'row',
      alignItems: 'center',
      //   justifyContent: 'space-between',
      backgroundColor: theme.colors.primary,
      // backgroundColor: 'red',
      height: responsiveHeight(11),
      width: SCREEN_WIDTH / 1.12,
      borderRadius: 10,
      shadowColor: theme.colors.black,
      shadowOpacity: 0.1,
      shadowOffset: { width: 0, height: 5 },
      shadowRadius: 4,
      elevation: 5,
      //   marginBottom: responsiveHeight(1),
      marginTop: responsiveHeight(-4.5),
      paddingHorizontal: responsiveWidth(5),
      paddingVertical: responsiveHeight(4),
    },
    balance: {
      flexDirection: 'row',
      //   paddingHorizontal: responsiveWidth(5),
      justifyContent: 'space-between',
      //   backgroundColor: 'red',
      width: '100%',
      //   marginHorizontal: responsiveWidth(10),
    },
    statement: {
      width: SCREEN_WIDTH / 1.12,
      //   backgroundColor: 'red',
    },
    iconbackground: {
      width: responsiveWidth(10),
      height: responsiveWidth(10),
      borderRadius: responsiveWidth(5),
      backgroundColor: theme.colors.walleticon,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
};
