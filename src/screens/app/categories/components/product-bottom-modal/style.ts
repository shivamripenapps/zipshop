import { useTheme } from '@themes';
import { Pixelate, responsiveHeight } from '@utils';
import { StyleSheet } from 'react-native';

export const useProductBottomModalStyles = () => {
  const { theme } = useTheme();
  return StyleSheet.create({
    blur: {
      ...StyleSheet.absoluteFillObject,
    },

    dimOverlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0,0,0,0.35)',
    },

    backdropTouchable: {
      ...StyleSheet.absoluteFillObject,
    },

    centerWrap: {
      ...StyleSheet.absoluteFillObject,
      justifyContent: 'flex-end',
    },
    container: {
      flex: 1,
    },
    card: {
      width: '100%',
      maxWidth: 420,
      backgroundColor: theme.colors.primary,
      borderTopEndRadius: 28,
      borderTopStartRadius: 28,
      paddingHorizontal: responsiveHeight(2),
      paddingBottom: responsiveHeight(3.2),
      paddingTop: responsiveHeight(3),
      alignItems: 'center',
      shadowColor: theme.colors.black,
      shadowOpacity: 0.1,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 8 },
      elevation: 10,
    },

    title: {
      fontWeight: 'bold',
      color: theme.colors.textMain,
      alignSelf: 'flex-start',
      marginVertical: Pixelate.fontPixel(10),
    },
    closeButton: {
      height: 40,
      width: 40,
      backgroundColor: theme.colors.primary,
      borderRadius: '50%',
      alignSelf: 'flex-end',
      marginRight: 20,
      marginBottom: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
};
