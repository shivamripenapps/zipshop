import { Platform, StyleSheet } from 'react-native';
import { useTheme } from '@themes';
import {
  responsiveHeight,
  responsiveWidth,
  SCREEN_WIDTH,
  responsiveFontSize,
} from '@utils';

export const OrderStyle = () => {
  const { theme } = useTheme();
  return StyleSheet.create({
    section: {
      height: responsiveHeight(20),
      //   backgroundColor: 'blue',
      marginHorizontal: responsiveWidth(5),
      marginTop: responsiveHeight(3),
      borderRadius: 10,
      borderWidth: 1,
      borderColor: theme.colors.grey2,
      paddingHorizontal: 10,
      paddingVertical: responsiveHeight(1),
    },
    header: { fontSize: 18 },
    image: {
      width: 100,
      height: 100,
      borderRadius: 8,
      marginRight: 10,
    },
    line: {
      width: '100%',
      height: 1,
      backgroundColor: theme.colors.grey2,
      marginTop: responsiveHeight(1),
      marginBottom: responsiveHeight(1.5),
    },
  });
};
