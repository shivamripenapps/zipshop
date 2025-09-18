import { useTheme } from '@themes';
import { Pixelate, responsiveHeight, responsiveWidth } from '@utils';
import { StyleSheet } from 'react-native';

export const useCategoriesStyles = () => {
  const { theme } = useTheme();
  return StyleSheet.create({
    container: { flexDirection: 'row', flex: 1, marginTop: 10 },
    contentContainer: { padding: responsiveWidth(2) },
    cartContainer: {
      position: 'absolute',
      bottom: 15,
      width: '100%',
      alignItems: 'center',
    },
  });
};
