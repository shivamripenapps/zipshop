import { Platform, StyleSheet } from 'react-native';
import { useTheme } from '@themes';
import { responsiveHeight, responsiveWidth, SCREEN_WIDTH } from '@utils';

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
    heading: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: SCREEN_WIDTH / 1.12,
      marginHorizontal: 20,
      marginVertical: 20,
      // backgroundColor: 'red',
      alignItems: 'center',
    },
    linear: {
      height: 55,
      justifyContent: 'center',
      marginBottom: 20,
      // flexDirection: 'row',
    },
    circle: {
      width: 25,
      height: 25,
      borderRadius: '50%',
      borderWidth: 1,
      borderColor: theme.colors.grey2,
      // backgroundColor: theme.colors.order_update,
    },
    line1: {
      width: 1,
      height: 25,
      backgroundColor: theme.colors.grey2,
      marginLeft: 11,
    },
    linear1: {
      flexDirection: 'row',
      gap: 7,
      alignItems: 'center',
      paddingHorizontal: 20,
    },
    heading_status: {
      flexDirection: 'column',
      gap: 5,
    },
    order_update: {
      width: SCREEN_WIDTH / 1.12,
      marginHorizontal: 20,
      flexDirection: 'column',
    },
    order_content: {
      flexDirection: 'column',
      alignItems: 'flex-start',
    },
    order_label: {
      flexDirection: 'row',
      gap: 10,
      alignItems: 'center',
    },
  });
};
