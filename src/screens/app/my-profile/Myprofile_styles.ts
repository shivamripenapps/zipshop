import { StyleSheet, Platform, StatusBar } from 'react-native';
import { useTheme } from '@themes';
import { responsiveHeight, responsiveWidth, SCREEN_WIDTH } from '@utils';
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
      marginVertical: responsiveHeight(2.5),
    },

    myprofile_avatar: {
      backgroundColor: 'skyblue',
      borderRadius: 50,
      marginRight: 12,
      height: 100,
      width: 100,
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
      borderRadius: 24,
      paddingHorizontal: 25,
      paddingVertical: 15,
      marginVertical: responsiveHeight(2),
      flexDirection: 'row',
      width: SCREEN_WIDTH / 1.12,
      justifyContent: 'space-between',
    },

    profile_container: {
      paddingHorizontal: responsiveWidth(5),
      marginTop: responsiveHeight(5),
      width: '100%',
      backgroundColor: 'yellow',
    },

    inputrow: {
      flexDirection: 'row',
      gap: 10,
      marginRight: 100,
      width: '100%',
    },
  });
};
