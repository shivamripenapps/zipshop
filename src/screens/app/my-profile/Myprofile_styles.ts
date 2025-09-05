import { StyleSheet, Platform, StatusBar } from 'react-native';
import { useTheme } from '@themes';
import { responsiveHeight, responsiveWidth } from '@utils';
import { Edit_square } from '@icons';

export const useMyProfileStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    Edit_square: {
      position: 'absolute',
      bottom: 0,
      backgroundColor: theme.colors.error,
      borderRadius: 20,
      padding: 6,
      borderWidth: 2,
      borderColor: 'white',
    },

    profileWrapper: {
      alignItems: 'center',
      marginTop: 20,
    },

    profile_view: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: responsiveHeight(2),
      // backgroundColor: 'green',
    },
    myprofile_avatar: {
      width: 100,
      height: 100,
      // backgroundColor: 'skyblue',
      borderRadius: 50,
      marginRight: 12,
    },

    avatar: {
      width: 55,
      height: 55,
      borderRadius: 25,
      marginRight: 12,
    },
    input_container: {
      borderWidth: 1,
      borderColor: theme.colors.profile,
      borderRadius: 20,
      paddingHorizontal: 25,
      paddingVertical: 15,
      marginVertical: responsiveHeight(2),
    },
    profile_container: {
      paddingHorizontal: responsiveWidth(5),
      marginTop: responsiveHeight(4),
      // marginTop: 30,
      // paddingHorizontal: 90,
      // backgroundColor: 'red',
      width: '100%',
    },
  });
};
