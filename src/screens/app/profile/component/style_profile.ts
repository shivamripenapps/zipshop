import { StyleSheet, Platform, StatusBar } from 'react-native';
import { useTheme } from '@themes';
import { responsiveHeight, responsiveWidth } from '@utils';

export const useProfileStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    status_bar: {
      marginTop:
        Platform.OS === 'android' ? Number(StatusBar.currentHeight) + 5 : 60,
      marginHorizontal: 25,
    },

    order_list: {
      flexDirection: 'row',
      width: '100%',
      gap: 10,
      // backgroundColor: 'green',
    },

    myProfile: {
      //   flexDirection: 'row',
      //   justifyContent: 'space-between',
      alignItems: 'center',
      top: 30,
      // fontWeight: 'bold',
      // paddingVertical: responsiveHeight(4),
    },

    profile_container: {
      paddingHorizontal: responsiveWidth(5),
      // marginTops: responsiveHeight(1.5),
    },

    header: {
      // marginTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
      height: responsiveHeight(11.6),
      // borderBottomLeftRadius: 10,
      // borderBottomRightRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: responsiveHeight(1),
    },

    cardContainer: {
      borderWidth: 1,
      borderColor: theme.colors.profile,
      borderRadius: 20,
      paddingHorizontal: 25,
      paddingVertical: 15,
      marginVertical: responsiveHeight(2),
      // backgroundColor : 'green'
    },

    email_profile: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'green',
      width: '100%',
    },

    divider: {
      height: 1,
      backgroundColor: theme.colors.divider,
      marginHorizontal: responsiveHeight(0.5),
      marginVertical: 5,
      marginBottom: 10,
    },

    container: {
      paddingHorizontal: 3,
      paddingVertical: responsiveWidth(2),
    },

    main_profile: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 10,
      marginBottom: 10,
    },

    iconLabelRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    labelText: {
      marginLeft: 10,
    },

    avatar: {
      width: 55,
      height: 55,
      borderRadius: 25,
      marginRight: 12,
    },

    textContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      // backgroundColor: 'skyblue',
      width: '100%',
    },

    phoneText: {
      color: theme.colors.email,

      // marginTop: 4,
    },
    zip_heading: {
      fontWeight: 'bold',
      fontSize: 25,
    },

    delete_box: {
      flexDirection: 'row',
      // alignItems: 'center',
      marginTop: 10,
      alignContent: 'center',
      alignSelf: 'center',
      gap: responsiveWidth(1),
    },

    list_style: {
      borderWidth: 1,
      borderColor: theme.colors.profile,
      borderRadius: 12,
      // paddingHorizontal: 25,
      paddingVertical: 17,
      // marginVertical: responsiveHeight(1.5),
      marginBottom: responsiveHeight(1.5),
      width: '49%',
      alignItems: 'center',
    },
    textMargin: { marginTop: 10 },
    logout: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    logoutIcon: {
      width: responsiveWidth(10),
      height: responsiveWidth(10),
      borderRadius: responsiveWidth(5),
      backgroundColor: theme.colors.transparent0,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
};
