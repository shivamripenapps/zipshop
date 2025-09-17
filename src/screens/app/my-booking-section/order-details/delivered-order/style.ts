import { useTheme } from '@themes';
import { SCREEN_WIDTH, responsiveHeight } from '@utils';
import { Platform, StyleSheet } from 'react-native';

export const useDeliveredDetailsStyles = () => {
  const { theme } = useTheme();
  return StyleSheet.create({
    header: {
      width: SCREEN_WIDTH,
      height: 50,
      backgroundColor: theme.colors.auroraGreen,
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

    container2: {
      width: SCREEN_WIDTH / 1.12,
      marginBottom: responsiveHeight(2),
      borderRadius: 10,
      borderWidth: 1,
      borderColor: theme.colors.profile,
      padding: 15,
    },
    title: {
      fontWeight: Platform.OS === 'ios' ? '500' : '700',
    },
    titleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    separator: {
      height: 1,
      backgroundColor: theme.colors.profile,
      marginVertical: 15,
    },
    downloadInvoice: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.colors.downloadInvoice,
      height: 50,
      marginTop: 15,
      borderBottomLeftRadius: 15,
      borderBottomRightRadius: 15,
      gap: 5,
    },
    downloadInvoiceText: {
      textDecorationLine: 'underline',
      textDecorationColor: theme.colors.upload_button,
    },

    linearContainer: {
      width: SCREEN_WIDTH,
      borderRadius: 30,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: responsiveHeight(2),
    },
    container3: {
      width: SCREEN_WIDTH / 1.12,
      marginBottom: responsiveHeight(2),
      borderWidth: 1,
      borderColor: theme.colors.profile,
      borderRadius: 12,
      padding: 16,
    },
    address: {
      marginTop: 5,
    },
    contactInfo: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    needHelp: {
      flexDirection: 'row',
      alignItems: 'center',
    },
  });
};
