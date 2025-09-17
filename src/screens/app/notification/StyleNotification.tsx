import { StyleSheet, Platform, StatusBar } from 'react-native';
import { useTheme } from '@themes';
import { responsiveHeight, responsiveWidth, SCREEN_WIDTH } from '@utils';

export const useNotificationStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    container: {
      width: SCREEN_WIDTH / 1.12,
      marginHorizontal: responsiveWidth(5),
      marginVertical: responsiveHeight(0.7),
      borderWidth: 1,
      borderColor: theme.colors.grey2,
      height: responsiveHeight(10),
      borderRadius: 12,
      paddingHorizontal: 10,
      paddingVertical: responsiveHeight(1),
    },

    time: {
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'flex-end',
    },
    icon_text: {
      flexDirection: 'row',
      gap: 10,
      alignItems: 'center',
    },
    date_style: {
      marginBottom: 10,
      fontWeight: 'bold',
      width: SCREEN_WIDTH / 1.12,
      marginHorizontal: 20,
    },
    notify_container: {
      marginVertical: responsiveHeight(1.5),
    },
    message: {
      width: '70%',
    },
    commonbox: {
      flex: 1,
    },
  });
};
