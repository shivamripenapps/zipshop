import { useTheme } from '@themes';
import { Pixelate, SCREEN_HEIGHT, SCREEN_WIDTH } from '@utils';
import { StyleSheet } from 'react-native';

export const useCartProductItemStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 14,
      width: SCREEN_WIDTH / 1.12,
      height: SCREEN_HEIGHT / 8,
      backgroundColor: theme.colors.primary,
      //borderBottomWidth: 1,
      borderBlockColor: theme.colors.borderColor1,
    },
    closeBtn: {
      position: 'absolute',
      right: 0,
      top: 10,
    },

    imageCard: {
      width: SCREEN_WIDTH / 4.5,
      height: SCREEN_WIDTH / 4.5,
      borderRadius: 14,
      backgroundColor: theme.colors.borderColor1,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 14,
    },

    body: {
      flex: 1,
      justifyContent: 'center',
      paddingRight: 8,
    },
    title: {
      fontWeight: '600',
      lineHeight: 20,
      marginBottom: 5,
    },
    weight: {
      marginBottom: 5,
    },
    priceRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    price: {
      fontWeight: '700',
      marginRight: 6,
    },
    oldPrice: {
      textDecorationLine: 'line-through',
    },
    right: {
      alignSelf: 'flex-end',
    },
    qtyContainer: {
      width: SCREEN_WIDTH / 5,
      height: SCREEN_WIDTH / 10,
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    qtyBox: {
      width: SCREEN_WIDTH / 5.13,
      height: SCREEN_WIDTH / 11,
      borderRadius: 10,
      backgroundColor: theme.colors.primary,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 10,
    },

    qtyBtnText: {
      fontSize: Pixelate.fontPixel(20),
      color: theme.colors.gradient1,
    },
    qtyText: {
      fontWeight: '600',
    },
  });
};
