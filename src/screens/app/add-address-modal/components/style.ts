import { useTheme } from '@themes';
import {
  Pixelate,
  responsiveHeight,
  responsiveWidth,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
} from '@utils';
import { StyleSheet } from 'react-native';

export const useAddAddressWithMapModalStyles = () => {
  const { theme } = useTheme();
  return StyleSheet.create({
    mainContainer: {
      flex: 1,
    },

    dimOverlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0, 0, 0, 0.79)',
    },
    backdropTouchable: {
      ...StyleSheet.absoluteFillObject,
    },
    container: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    closeButton: {
      height: 35,
      width: 35,
      backgroundColor: theme.colors.primary,
      borderRadius: '50%',
      alignSelf: 'flex-end',
      marginRight: 20,
      marginBottom: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    card: {
      backgroundColor: theme.colors.primary,
      borderTopLeftRadius: Pixelate.fontPixel(24),
      borderTopRightRadius: Pixelate.fontPixel(24),
      height: SCREEN_HEIGHT / 1.14,
      alignItems: 'center',
      overflow: 'hidden',
    },

    map: {
      ...StyleSheet.absoluteFillObject,
    },
    addressSection: {
      backgroundColor: theme.colors.primary,
      padding: Pixelate.fontPixel(20),
      borderTopLeftRadius: Pixelate.fontPixel(24),
      borderTopRightRadius: Pixelate.fontPixel(24),
      height: SCREEN_HEIGHT / 1.9,
      position: 'absolute',
      bottom: 0,
      shadowColor: theme.colors.black,
      shadowOpacity: 0.5,
      shadowRadius: 10,
      elevation: 5,
    },
    down: {
      height: 4,
      backgroundColor: theme.colors.grey3,
      width: SCREEN_WIDTH / 4,
      borderRadius: 2,
      alignSelf: 'center',
    },
    addressContainer: {
      flexDirection: 'row',
      marginTop: responsiveHeight(3),
      alignSelf: 'center',
      justifyContent: 'space-between',
      width: SCREEN_WIDTH / 1.12,
    },
    addressBox: { width: SCREEN_WIDTH / 1.9 },
    addressTitle: {
      marginBottom: responsiveHeight(0.5),
    },

    changeButton: {
      width: SCREEN_WIDTH / 4.5,
      height: SCREEN_HEIGHT / 20,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.colors.lightGrayishRed,
      borderRadius: Pixelate.fontPixel(10),
    },
    separator: {
      height: 1,
      backgroundColor: theme.colors.cartSeparator,
      marginVertical: responsiveHeight(2.2),
    },
    input: {
      borderWidth: 1,
      borderColor: theme.colors.profile,
      width: SCREEN_WIDTH / 1.12,
      height: 50,
      borderRadius: Pixelate.fontPixel(30),
      paddingHorizontal: Pixelate.fontPixel(20),
      marginBottom: responsiveHeight(2),
    },
    saveAsLabel: {
      marginBottom: responsiveHeight(1),
    },
    saveAsContainer: {
      flexDirection: 'row',
      marginBottom: responsiveHeight(2),
    },
    btn: { borderRadius: Pixelate.fontPixel(50) },
    button: {
      paddingVertical: Pixelate.fontPixel(7),
      paddingHorizontal: Pixelate.fontPixel(25),
      borderRadius: Pixelate.fontPixel(20),
      marginHorizontal: Pixelate.fontPixel(5),
      borderWidth: 1,
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.profile,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
};
