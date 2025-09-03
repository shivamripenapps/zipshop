import { useTheme } from '@themes';
import { responsiveHeight } from '@utils';
import { StyleSheet } from 'react-native';

export const useLocationPermissionModalStyles = () => {
  const { theme } = useTheme();
  return StyleSheet.create({
    backdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0, 0, 0, 0.9)',
    },
    centerWrap: {
      ...StyleSheet.absoluteFillObject,
      justifyContent: 'flex-end',
    },
    card: {
      width: '100%',
      maxWidth: 420,
      backgroundColor: theme.colors.primary,
      borderTopEndRadius: 28,
      borderTopStartRadius: 28,
      paddingHorizontal: 24,
      paddingTop: 26,
      paddingBottom: 18,
      alignItems: 'center',
      shadowColor: theme.colors.black,
      shadowOpacity: 0.1,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 8 },
      elevation: 10,
    },

    title: {
      fontSize: 24,
      fontWeight: '700',
      color: '#0E1220',
      alignSelf: 'flex-start',
      marginVertical: 4,
    },
  });
};
