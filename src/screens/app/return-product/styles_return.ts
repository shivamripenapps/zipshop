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
      marginBottom: 12,
    },
    radioCircle: {
      height: 20,
      width: 20,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: theme.colors.radio_circle,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
    },
    selected: {
      borderColor: theme.colors.radio_border,
    },
    selectedRb: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: theme.colors.radio_Select,
    },
    address: {
      flexDirection: 'row',
      marginBottom: 10,
    },
    address_view: {
      flexDirection: 'column',
    },
    address_text: { marginTop: 5 },
    radioText: {
      fontSize: 16,
      color: theme.colors.radio_text,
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
      width: SCREEN_WIDTH / 1.12,
    },
    address_section: {
      marginTop: responsiveHeight(1.8),
      paddingRight: responsiveWidth(Platform.OS === 'ios' ? 10 : 6.5),
    },
    ReturnProduct_box: {
      flexDirection: 'row',
      height: 100,
      borderWidth: 1,
      marginVertical: 5,
      padding: 10,
      paddingRight: 0,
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
      width: 200,
    },
    reason_input: {
      borderWidth: 1,
      borderColor: theme.colors.optinput,
      borderRadius: 8,
      paddingBottom: responsiveHeight(4),
      paddingHorizontal: responsiveWidth(2.7),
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
      paddingTop: responsiveHeight(0.3),
    },
    upload_box: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    radio_text: {
      alignSelf: 'flex-start',
      marginTop: 2,
    },

    // return request
    return_request: {
      width: responsiveWidth(100),
      height: responsiveHeight(77),
      backgroundColor: 'white',
      padding: 20,
      // borderRadius: 25,
      borderTopEndRadius: 25,
      borderTopStartRadius: 25,
    },

    overlay: {
      flex: 1,
      backgroundColor: theme.colors.transparent5,
      justifyContent: 'flex-end',
      alignItems: 'center',
      // borderRadius: -10
    },

    content: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: SCREEN_WIDTH / 1.12,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.grey2,
      paddingBottom: responsiveHeight(2.5),
    },
    text: {
      textAlign: 'center',
    },

    notify_content: {
      marginVertical: responsiveHeight(2),
    },
    send_text: {
      marginTop: responsiveHeight(4),
      marginBottom: responsiveHeight(1.7),
    },
    scroll_style: { width: SCREEN_WIDTH / 1.12 },
    return_heading: {
      marginVertical: 15,
      width: '100%',
    },
    ReturnProductbox: {
      width: SCREEN_WIDTH / 1.12,
      borderWidth: 1,
      borderColor: theme.colors.grey2,
      // backgroundColor: 'red',
      // alignItems: 'center',
      // justifyContent: 'center',
      marginHorizontal: 20,
      padding: 10,
      borderRadius: 10,
      marginVertical: responsiveHeight(3),
    },
    heading: {
      height: responsiveHeight(5),
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.grey2,
      paddingVertical: responsiveHeight(1),
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    radio: {
      width: 22,
      height: 22,
      borderRadius: '50%',
      borderWidth: 1,
      borderColor: theme.colors.grey2,
      right: 11,
    },
    checked: {
      backgroundColor: theme.colors.gradient1,
      width: 22,
      height: 22,
      borderRadius: '50%',
    },
    allselect: {
      backgroundColor: theme.colors.gradient1,
    },
  });
};
