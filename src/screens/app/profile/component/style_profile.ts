import { StyleSheet, Platform, StatusBar } from 'react-native';
import { useTheme } from '@themes';
import { responsiveHeight, responsiveWidth } from '@utils';

export const useprofileStyles = () => {
  // const { theme } = useTheme();

  return StyleSheet.create({
    status_bar: {
      marginTop:
        Platform.OS === 'android' ? Number(StatusBar.currentHeight) + 5 : 60,
      // marginHorizontal: 25,
    },

    myProfile: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },

    profile_container: {
      //   backgroundColor: '#fff',
      paddingHorizontal: responsiveWidth(5),
    },

    cardContainer: {
      borderWidth: 1,
      borderColor: '#00AEEF',
      borderRadius: 20,
      paddingHorizontal: 25,
      paddingVertical: 15,
      marginVertical: responsiveHeight(2),
      //   margin: 10,
      //   width : SCREEN_WIDTH * 0.9
    },

    email_profile: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    divider: {
      height: 1,
      backgroundColor: '#E0E0E0',
      marginHorizontal: responsiveHeight(0.5),
      marginVertical: 5,
      marginBottom: 10,
    },

    container: {
      //   flex: 1,
      //   backgroundColor: 'green',
      paddingHorizontal: 3,
      paddingVertical: responsiveWidth(2), // optional for top/bottom spacing
    },

    main_profile: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 10,
      marginBottom: 10,
      //   backgroundColor: 'skyblue',
    },

    iconLabelRow: {
      flexDirection: 'row',
      alignItems: 'center',
      //   backgroundColor: 'yellow',
    },

    labelText: {
      marginLeft: 10,
    },

    avatar: {
      width: 50,
      height: 50,
      borderRadius: 25,
      marginRight: 12,
      backgroundColor: 'red',
    },

    textContainer: {
      flex: 1,
    },

    emailText: {
      color: '#888',
      marginTop: 4,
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
  });
};
