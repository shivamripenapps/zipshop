import { useTheme } from '@themes';
import {
  responsiveHeight,
  responsiveWidth,
  SCREEN_WIDTH,
} from '@utils';
import { StyleSheet } from 'react-native';

export const useMyCartStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    main: {
      paddingHorizontal: responsiveWidth(2),
    },
    firstCart: {
      marginTop: responsiveHeight(1),
    },
    cartSeparator: {
      height: 1,
      width: SCREEN_WIDTH / 1.11,
      backgroundColor: theme.colors.borderColor1,
      marginVertical: responsiveHeight(1),
    },
  });
};
