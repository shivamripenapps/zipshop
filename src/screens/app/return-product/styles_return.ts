import { responsiveHeight, responsiveWidth, SCREEN_WIDTH } from '@utils';
import { Platform, StyleSheet } from 'react-native';
import { useTheme } from '@themes';

export const useReturnProductStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    appContainer: {
      flex: 1,
      marginHorizontal: 20,
    },
    title: {
      fontSize: 18,
      marginBottom: 10,
    },
    container: {
      flexDirection: 'column',
    },
    radioContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },
    radioCircle: {
      height: 20,
      width: 20,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: '#D0D4D7',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
    },
    selectedRb: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: '#007AFF',
    },
    radioText: {
      fontSize: 16,
      color: '#333',
    },
    result: {
      marginTop: 20,
      fontSize: 16,
      fontWeight: 'bold',
    },
    address_heading: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 95,
    },
    address_section: {
      marginTop: responsiveHeight(1.8),
      paddingRight: responsiveWidth(Platform.OS === 'ios' ? 10 : 6.5),
      //   backgroundColor: 'red',
    },
    ReturnProduct_box: {
      flexDirection: 'row',
      width: SCREEN_WIDTH / 1.12,
      height: 100,
      borderWidth: 1,
      marginVertical: 5,
      padding: 10,
      borderRadius: 10,
      borderColor: theme.colors.grey2,
    },
    image_background: {
      width: 74,
      backgroundColor: theme.colors.grey2,
      alignItems: 'center',
      justifyContent: 'center',
      height: 74,
      borderRadius: 8,
    },
    Text_view: {
      flexDirection: 'column',
      marginLeft: 10,
    },
    reason_input: {
      borderWidth: 1,
      borderColor: theme.colors.optinput,
      borderRadius: 8,
      paddingBottom: responsiveHeight(4),
      paddingLeft: responsiveWidth(1),
      marginTop: responsiveHeight(1),
      height: 75,
      width: SCREEN_WIDTH / 1.12,
    },
    upload_view: {
      borderStyle: 'dashed',
      borderWidth: 2,
      height: 50,
      width: SCREEN_WIDTH / 1.12,
      borderColor: theme.colors.grey2,
      paddingHorizontal: responsiveWidth(2.7),
      //   paddingVertical: responsiveHeight(1),
      paddingTop: responsiveHeight(0.3),
    },
    upload_box: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      //   marginTop: responsiveHeight(1),

      //   backgroundColor: 'red',s
    },
    radio_text: {
      alignSelf: 'flex-start',
      marginTop: 2,
    },
  });
};
