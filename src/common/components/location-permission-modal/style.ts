import { useTheme } from '@themes';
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
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 20,
    },
    card: {
      width: '100%',
      maxWidth: 420,
      backgroundColor: theme.colors.primary,
      borderRadius: 28,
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
    iconWrap: {
      marginBottom: 14,
      alignItems: 'center',
      justifyContent: 'center',
    },
    title: {
      fontSize: 24,
      fontWeight: '700',
      color: '#0E1220',
      textAlign: 'center',
      marginTop: 2,
    },
    body: {
      textAlign: 'center',
      color: '#6B7280',
      fontSize: 15,
      lineHeight: 22,
      marginTop: 10,
    },
    primaryBtn: {
      width: '100%',
      marginTop: 18,
    },
    secondary: {
      marginTop: 14,
      fontSize: 16,
      color: '#3992FE',
      fontWeight: '600',
    },
  });
};
