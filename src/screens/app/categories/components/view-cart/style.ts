import { useTheme } from '@themes';
import { SCREEN_WIDTH } from '@utils';
import { StyleSheet } from 'react-native';

export const useViewCartButtonStyles = () => {
  const { theme } = useTheme();
  return StyleSheet.create({
    container: {
      height: 60,
      width: SCREEN_WIDTH / 2.1,
      flexDirection: 'row',
      backgroundColor: theme.colors.discountedPrice,
      padding: 12,
      borderRadius: 37,
      alignItems: 'center',
    },
    iconContainer: {
      backgroundColor: theme.colors.primary,
      borderRadius: 20,
      padding: 8,
    },

    textContainer: {
      flex: 1,
      marginLeft: 12,
    },
    title: {
      fontWeight: 'bold',
    },
    subtitle: {
      marginTop: 2,
    },
    arrowIcon: {
      width: 30,
      height: 30,
      borderRadius: '50%',
      backgroundColor: theme.colors.whiteTransparent,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
};
