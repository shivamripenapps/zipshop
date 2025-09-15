import { useTheme } from '@themes';
import { SCREEN_WIDTH } from '@utils';
import { StyleSheet } from 'react-native';

export const useOrderCardStyles = () => {
  const { theme } = useTheme();
  return StyleSheet.create({
    card: {
      borderColor: theme.colors.profile,
      borderWidth: 1,
      backgroundColor: theme.colors.primary,
      width: SCREEN_WIDTH / 1.08,
      borderRadius: 16,
      padding: 16,
      marginBottom: 20,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 15,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.platinum,
      paddingBottom: 15,
    },
    orderId: {
      fontWeight: '500',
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
    productImages: {
      flexDirection: 'row',
      marginBottom: 12,
    },
    productInfo: {
      flexDirection: 'column',
      paddingLeft: 20,
      marginBottom: 10,
    },
    productText: {
      fontSize: 14,
      color: theme.colors.textMain,
    },
    bullet: {
      fontSize: 18,
      fontWeight: 'bold',
      color: theme.colors.black,
    },
    firstProductDetail: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
    },
    moreText: {
      paddingTop: 3,
      fontWeight: '500',
    },
    footerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: theme.colors.productcard,
      borderBottomLeftRadius: 16,
      borderBottomRightRadius: 16,
      height: 50,
      paddingHorizontal: 16,
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    totalPrice: {
      fontSize: 16,
      fontWeight: '400',
      color: theme.colors.textMain,
    },
    amount: {
      fontWeight: '500',
    },
    reOrderButton: {
      borderRadius: 8,
    },
  });
};
