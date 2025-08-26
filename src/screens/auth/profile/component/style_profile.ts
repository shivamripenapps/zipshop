import { StyleSheet } from 'react-native';
import { useTheme } from '@themes';
import {
  responsiveHeight,
  responsiveWidth,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
  Pixelate,
  responsiveFontSize,
} from '@utils';

export const useprofileStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    profile_container: {
    //   backgroundColor: '#fff',
      paddingHorizontal: responsiveWidth(5),
    },

    cardContainer: {
      borderWidth: 1,
      borderColor: '#00AEEF',
      borderRadius: 20,
      padding: 12,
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
  });
};
