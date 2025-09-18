import { Platform, StyleSheet } from 'react-native';
import { useTheme } from '@themes';
import {
  responsiveHeight,
  responsiveWidth,
  SCREEN_WIDTH,
  responsiveFontSize,
} from '@utils';

export const useAppStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    main: {
      flex: 1,
    },

    order_card: {
      flexDirection: 'row',
      alignItems: 'center',
      width: responsiveWidth(90.5),
      height: responsiveHeight(9),
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.colors.gradient2,
      paddingHorizontal: 15,
      backgroundColor: theme.colors.primary,
    },

    //header linear gradient
    header_gradient: {
      height: responsiveHeight(15),
      justifyContent: 'center',
    },

    //content inside header
    header_content: {
      marginTop: responsiveHeight(2.7),
      marginHorizontal: responsiveWidth(5.6),
      height: responsiveHeight(5),
      paddingBottom: responsiveHeight(1.5),
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: SCREEN_WIDTH / 1.13,
    },

    delivernow: {
      flexDirection: 'column',
    },

    address_icon: {
      flexDirection: 'row',
    },

    bell_right_icon: {
      height: 43,
      width: 43,
      borderColor: theme.colors.bell_icon,
      borderWidth: 1,
      borderRadius: 5,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: responsiveWidth(13),
    },

    wallet_right_icon: {
      height: 42,
      width: 42,
      borderColor: theme.colors.bell_icon,
      borderWidth: 1,
      borderRadius: 5,
      alignItems: 'center',
      justifyContent: 'center',
      // marginLeft: 10,
    },

    search_bar: {
      width: '100%',
      position: 'relative',
    },

    order_now: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginHorizontal: 20,
      marginVertical: responsiveHeight(1),
    },

    uploadbox: {
      height: responsiveHeight(6),
      width: responsiveHeight(6),
      borderRadius: 12,
      backgroundColor: theme.colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      marginLeft: 15,
    },

    swiggyBox: {
      height: responsiveHeight(6),
      width: responsiveHeight(6),
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
    },

    upload_view: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginVertical: responsiveHeight(1),
    },

    schedule:{
      fontWeight: 'bold'
    },
    upload_container: {
      marginHorizontal: 1,
      width: responsiveWidth(Platform.OS === 'ios' ? 90.5 : 89.8),
      // height: responsiveHeight(Platform.OS === 'ios' ? 8.75 : 8.6),
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: 13,
      paddingVertical: 1,
      paddingHorizontal: 1,
      backgroundColor: theme.colors.primary,
    },

    gradient_border: {
      marginHorizontal: 20,
      // width: responsiveWidth(90.5),
      width: responsiveWidth(Platform.OS === 'ios' ? 90.6 : 90.5),
      // height: responsiveHeight(8.75),
      // height: responsiveHeight(Platform.OS === 'ios' ? 8 : 6),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-start',
      borderRadius: 14,
      marginVertical: responsiveHeight(1.5),
      paddingVertical: 1,
    },

    view_main: {
      flexDirection: 'column',
      flex: 1,
    },

    uploadText: {
      flex: 1,
      marginLeft: 12,
    },

    upload_text: {
      // marginLeft: 6,
      paddingBottom: 3,
    },

    text_view: {
      borderBottomWidth: 1,
      borderBottomColor: 'black',
      marginLeft: 6,
      marginBottom: 5,
    },

    upload_success: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    icon_text: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      margin: 8,
    },

    separator: {
      width: SCREEN_WIDTH / 1.23,
      height: 1,
      backgroundColor: theme.colors.upload_separator,
      marginTop: 10,
      marginHorizontal: 15,
    },

    tick_back: {
      width: 20,
      height: 20,
      backgroundColor: theme.colors.order_upload,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },

    //SHOP BY CATEGORY
    flatlistStyle: {
      paddingHorizontal: 15,
      paddingVertical: 3,
    },

    //recommended styles
    recommended: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginRight: 25,
      alignItems: 'center',
      // backgroundColor: 'red',
      // marginHorizontal: 20,
    },

    flatlist_recommended: {
      paddingHorizontal: 10,
    },
    headerContainer: {
      width: '100%',
      backgroundColor: theme.colors.tertiary,
      height: responsiveHeight(48),
      borderBottomLeftRadius: responsiveHeight(18),
      borderBottomRightRadius: responsiveHeight(18),
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: SCREEN_WIDTH,
      paddingHorizontal: responsiveWidth(5),
    },

    //search bar

    search: {
      borderRadius: 12,
      width: SCREEN_WIDTH / 1.1,
      marginBottom: responsiveHeight(1),
      paddingHorizontal: responsiveWidth(3),
    },

    //box styles

    box: {
      width: responsiveWidth(90),
      height: responsiveHeight(16),
      backgroundColor: '#ccc',
      marginHorizontal: 9,
      marginVertical: 10,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 20,
      overflow: 'hidden',
    },

    // banner card styles

    ban_card_text: {
      fontSize: 10,
    },

    bannerImageContainer: {
      width: responsiveWidth(65),
      height: responsiveHeight(20),
      backgroundColor: theme.colors.borderColor1,
    },

    text_ban_card: {
      marginRight: responsiveWidth(1),
      position: 'absolute',
      fontWeight: 'bold',
      fontSize: 16,
      color: theme.colors.primary,
    },

    subtext_ban_card: {
      top: responsiveHeight(4),
      marginRight: responsiveWidth(1),
      position: 'absolute',
      fontWeight: 'bold',
      fontSize: 10,
      color: theme.colors.primary,
    },

    subtext2_ban_card: {
      top: responsiveHeight(6),
      marginRight: responsiveWidth(1),
      position: 'absolute',
      fontWeight: 'bold',
      fontSize: 10,
      color: theme.colors.primary,
    },

    ban_card_box: {
      position: 'absolute',
      top: responsiveHeight(3),
      bottom: 5,
      width: responsiveWidth(50),
      height: responsiveHeight(13),
      marginBottom: responsiveHeight(3),
    },

    ban_card_discount: {
      position: 'absolute',
      top: 80,
      backgroundColor: theme.colors.primary,
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 25,
    },

    //most loved heading

    most_loved: {
      fontWeight: 'bold',
      // fontSize = responsiveFontSize(Platform.OS === 'ios' ? 3 : 2.8),
      marginLeft: 20,
      marginTop: responsiveHeight(1.5),
      marginBottom: responsiveHeight(1),
    },

    // product card styles

    productImage: {
      alignSelf: 'center',
      marginTop: responsiveHeight(5),
    },
    productDetailsContainer: {
      width: responsiveWidth(90),
    },

    productWeightContainer: {
      width: responsiveWidth(25),
      height: responsiveHeight(4),
      marginTop: responsiveHeight(2),
      alignSelf: 'flex-start',
    },
    productWeight: {
      backgroundColor: theme.colors.weight,
      paddingVertical: 1,
      padding: responsiveWidth(2),
      alignSelf: 'flex-start',
    },
    productName: {
      fontWeight: 'bold',
    },

    pcPriceSection: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: responsiveWidth(0.5),
    },

    pcPrice: {
      padding: responsiveWidth(1),
    },
    pcStrikePrice: {
      textDecorationLine: 'line-through',
    },
    boderline: {
      marginTop: responsiveHeight(1.5),
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.borderColor1,
    },
    productDescription: {
      marginTop: responsiveHeight(1.5),
      color: theme.colors.productDescription,
    },
    readMore: {
      color: theme.colors.gradient1,
      fontWeight: '600',
      marginTop: 4,
    },

    similarProductsHeading: {
      marginTop: responsiveHeight(1.5),
      marginBottom: responsiveHeight(1.5),
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: responsiveWidth(90),
    },

    pcContainer: {
      borderRadius: responsiveWidth(4),
      borderWidth: 1,
      borderColor: theme.colors.borderColor1,
      backgroundColor: theme.colors.primary,
      overflow: 'hidden',
      marginLeft: responsiveWidth(3),
    },

    pcImageContainer: {
      width: responsiveWidth(35),
      height: responsiveHeight(15),
      backgroundColor: theme.colors.borderColor1,
      paddingVertical: responsiveWidth(2),
    },

    pcImageadditem: {
      position: 'absolute',
      bottom: 5,
      right: 8,
      backgroundColor: theme.colors.gradient1,
      width: responsiveWidth(6),
      height: responsiveWidth(6),
      borderRadius: responsiveWidth(3),
      justifyContent: 'center',
      alignItems: 'center',
    },

    pcImageOverlay: {
      position: 'absolute',
      top: 10,
      right: 10,
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: theme.colors.wishlist,
      justifyContent: 'center',
      alignItems: 'center',
    },

    pcAddButton: {
      borderWidth: 1,
      borderColor: theme.colors.transparent0,
      borderRadius: 20,
      alignItems: 'center',
      width: 105,
      height: 30,
      justifyContent: 'center',
      backgroundColor: theme.colors.primary,
    },

    pcWeightContainer: {
      width: responsiveWidth(25),
      height: responsiveHeight(4),
      justifyContent: 'center',
      padding: responsiveWidth(2),
    },

    pcTextContainer: {
      width: responsiveWidth(25),
      height: responsiveHeight(4),
      marginTop: responsiveHeight(1),
    },

    pcWeightItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: responsiveWidth(25),
      height: responsiveHeight(5),
    },

    pcDiscountBadge: {
      position: 'absolute',
      bottom: 5,
      left: 5,
      backgroundColor: theme.colors.gradient1,
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 25,
    },

    pcWeight: {
      backgroundColor: theme.colors.weight,
      paddingVertical: 1,
      marginRight: responsiveWidth(10),
      textAlign: 'center',
    },

    pcName: {
      paddingLeft: responsiveWidth(1.7),
      width: responsiveWidth(25),
      fontSize: responsiveFontSize(1.7),
    },

    bottomContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.colors.primary,
      shadowColor: theme.colors.secondary,
      shadowOffset: {
        width: 0,
        height: -2,
      },
      shadowOpacity: 0.05,
      shadowRadius: 16,
      elevation: 8,
    },

    bottomButtonsContainer: {
      marginBottom: 24,
      paddingTop: 20,
      flexDirection: 'row',
      alignItems: 'center',
      width: responsiveWidth(90),
    },

    viewCartBtn: {
      borderWidth: 1,
      borderColor: theme.colors.error,
      borderRadius: 12,
      paddingVertical: responsiveHeight(1.8),
      paddingHorizontal: responsiveWidth(5),
      marginHorizontal: responsiveWidth(2),
      width: responsiveWidth(37),
      alignItems: 'center',
    },
    viewCartText: {
      color: theme.colors.black,
      fontSize: responsiveFontSize(2),
    },
    qtyContainer: {
      flexDirection: 'row',
      backgroundColor: theme.colors.error,
      borderRadius: 12,
      paddingHorizontal: responsiveWidth(3),
      paddingVertical: responsiveHeight(1.6),
      width: responsiveWidth(37),
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    qtyControl: {
      color: theme.colors.primary,
      fontSize: responsiveFontSize(2.5),
      fontWeight: '700',
      marginHorizontal: responsiveWidth(2),
    },
    qtyText: {
      color: theme.colors.primary,
      fontSize: responsiveFontSize(2),
      fontWeight: '600',
    },
    //search bar
    searchContainer: {
      alignSelf: 'center',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: theme.colors.primary,
      // backgroundColor: 'red',
      height: responsiveHeight(5),
      width: SCREEN_WIDTH / 1.12,
      borderRadius: 10,
      shadowColor: theme.colors.black,
      shadowOpacity: 0.1,
      shadowOffset: { width: 0, height: 5 },
      shadowRadius: 4,
      elevation: 5,
      marginBottom: responsiveHeight(1),
      marginTop: responsiveHeight(-2),
    },
    backButton: {
      marginRight: responsiveWidth(2),
    },
    searchInput: {
      backgroundColor: theme.colors.transparent0,
      paddingLeft: responsiveWidth(5),
      width: SCREEN_WIDTH / 1.1,
      flex: 1,
      height: responsiveHeight(3),
      marginLeft: 0,
    },

    //header text
    headerText: {
      fontSize: responsiveFontSize(2.5),
      fontWeight: '700',
      color: theme.colors.primary,
      marginBottom: responsiveHeight(0.5),
    },
    headerAddress: {
      fontSize: responsiveFontSize(1.5),
      color: theme.colors.primary,
    },

    upload: {
      color: theme.colors.upload_button,
    },

    order_between: {
      flex: 1,
      marginLeft: 12,
    },
    uploadlist: {
      fontWeight: '600',
    },
    scroll: {
      flex: 1,
      backgroundColor: theme.colors.primary,
    },
    search_icon: {
      marginRight: 10,
    },
  });
};
