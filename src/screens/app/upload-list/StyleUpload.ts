import { Platform, StyleSheet } from 'react-native';
import { useTheme } from '@themes';
import {
  responsiveHeight,
  responsiveWidth,
  SCREEN_WIDTH,
  responsiveFontSize,
} from '@utils';
import { UploadList } from './UploadList';

export const UploadListStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.transparent0,
      //   marginHorizontal: responsiveWidth(5),
    },
    uploadHeader: {
      alignItems: 'center',
      marginVertical: 15,
      //   backgroundColor: theme.colors.error,
    },
    upload_subtext: {
      marginVertical: responsiveHeight(1),
    },
    uploadBox: {
      flexDirection: 'row',
      borderWidth: 1,
      borderColor: theme.colors.wishlist,
      height: responsiveHeight(15),
      width: SCREEN_WIDTH / 1.12,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'space-evenly',
      marginHorizontal: responsiveWidth(5),
    },
    pictureView: {
      flexDirection: 'column',
      alignItems: 'center',
      //   marginVertical: responsiveHeight(1),
    },

    upload_image: {
      marginTop: 20,
      width: SCREEN_WIDTH / 1.12,
    },
    picture: {
      width: responsiveWidth(12),
      height: responsiveWidth(12),
      borderRadius: responsiveWidth(7.5),
      //   backgroundColor: theme.colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    upload_label: {
      marginVertical: responsiveHeight(1),
      fontSize: responsiveFontSize(Platform.OS === 'ios' ? 1.5 : 1.6),
    },
    VerticalRule: {
      width: 3,
      height: 50,
      backgroundColor: theme.colors.profile,
    },
    uploadlist: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: SCREEN_WIDTH / 1.12,
      marginTop: responsiveHeight(2),
      marginHorizontal: responsiveWidth(5),
      borderBottomWidth: 2,
      borderBottomColor: theme.colors.profile,
      paddingBottom: responsiveHeight(1),
    },
    uploadlist_icon: {
      marginTop: responsiveHeight(0.4),
      //   marginLeft: responsiveWidth(1),
      marginRight: responsiveWidth(2),
    },
    upload_text: {
      flexDirection: 'column',
      height: responsiveHeight(7),
      marginRight: responsiveWidth(19),
      marginBottom: responsiveHeight(1),
      //   backgroundColor: 'skyblue',
    },
    HorizontalRule: {
      width: SCREEN_WIDTH / 1.12,
      height: 1,
      backgroundColor: theme.colors.profile,
      marginTop: responsiveHeight(1),
    },
    upload_list_subtext: {
      marginVertical: responsiveHeight(0.5),
    },
  });
};
