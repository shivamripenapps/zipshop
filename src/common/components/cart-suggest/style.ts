import { useTheme } from '@themes';
import { Pixelate, responsiveHeight, responsiveWidth } from '@utils';
import { StyleSheet } from 'react-native';

export const useCartSuggestStyles = () => {
  const { theme } = useTheme();
  return StyleSheet.create({
    container: {
      height: 80,
      width: '100%',
      borderWidth: 1,
      borderColor: theme.colors.cellLine,
      borderRadius: 10,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 5,
      marginVertical: responsiveHeight(1),
    },

    leftConiner: {
      width: responsiveWidth(30),
      height: '100%',
      flexDirection: 'row',
      alignItems: 'center',
    },
    imageBox: {
      backgroundColor: theme.colors.tertiary,
      width: '50%',
      height: '80%',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 5,
    },
    weightText: { marginLeft: 10 },

    rightContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-evenly',
      width: responsiveWidth(37),
    },

    priceText: { marginRight: 10, fontWeight: 'bold' },

    pcAddButton: {
      borderWidth: 1,
      borderColor: theme.colors.transparent0,
      borderRadius: 8,
      alignItems: 'center',
      width: responsiveWidth(17.5),
      height: responsiveHeight(3.62),
      justifyContent: 'center',
      backgroundColor: theme.colors.primary,
    },
  });
};
