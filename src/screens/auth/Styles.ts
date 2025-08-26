/* eslint-disable prettier/prettier */
import { Platform, StyleSheet } from 'react-native';
import { useTheme } from '@themes';
import {
  responsiveHeight,
  responsiveWidth,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
  Pixelate,
  responsiveFontSize,
} from '@utils';

export const useAuthStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    // Login...

    container: {
      alignItems: 'center',
    },
    heading: {
      textAlign: 'center',
      color: theme.colors.text1,
      marginTop: responsiveHeight(10),
    },

    subtext: {
      fontWeight: '400',
      fontSize: 16,
      lineHeight: 25,
      letterSpacing: -0.23,
      textAlign: 'center',
      color: theme.colors.subtext,
      marginTop: responsiveHeight(3),
    },

    gradientheading: {
      marginTop: responsiveHeight(12),
    },

    inputContainer: {
      marginTop: responsiveHeight(3),
      width: SCREEN_WIDTH / 1.12,
    },

    arrow_btn: {
      position: 'absolute',
      left: 3,
    },

    inputContainer1: {
      marginTop: responsiveHeight(1),
      width: SCREEN_WIDTH / 1.12,
    },
    bottomLine: {
      position: 'absolute',
      top: responsiveHeight(75),
      flexDirection: 'row',
      justifyContent: 'center',
    },

    backbtn: {
      backgroundColor: theme.colors.text1,
    },

    //forget password link
    forget: {
      color: theme.colors.text1,
      alignSelf: 'flex-end',
      fontWeight: 200,
      fontSize: 16,
      lineHeight: 25,
      textDecorationLine: 'underline',
      marginTop: responsiveHeight(1),
      marginLeft: responsiveWidth(55),
    },

    button: {
      backgroundColor: theme.colors.text1,
      opacity: 0.4,
      width: SCREEN_WIDTH / 1.12,
      height: responsiveHeight(6),
      columnGap: 10,
      borderRadius: 12,
      marginTop: responsiveHeight(5),
    },

    pass_arrow: {
      flexDirection: 'row',
      // alignItems: 'center',
      justifyContent: 'center',
      marginTop: responsiveHeight(11),
      width: '100%',
      gap: 65,
      // paddingHorizontal: 30,
    },

    text: {
      fontWeight: 'bold',
      fontSize: 25,
      lineHeight: 40,
      letterSpacing: -0.23,
      textAlign: 'center',
      marginTop: responsiveHeight(5),
    },

    account: {
      flexDirection: 'row',
      color: theme.colors.account,
      alignSelf: 'center',
      fontSize: 16,
      marginTop: responsiveHeight(16),
    },

    signup_link: {
      color: theme.colors.text1,
      alignSelf: 'center',
      fontWeight: 'bold',
      fontSize: 16,
      marginTop: responsiveHeight(16),
    },

    // forget password
    pass_recovery: {
      fontSize: responsiveFontSize(2),
      fontWeight: 'bold',
    },

    forget_heading: {
      fontWeight: 'bold',
      fontSize: 25,
      lineHeight: 40,
      letterSpacing: -0.23,
      textAlign: 'center',
      marginTop: responsiveHeight(5),
      alignItems: 'center',
    },
    forget_subheading: {
      fontWeight: '400',
      fontSize: 16,
      lineHeight: 25,
      letterSpacing: -0.23,
      textAlign: 'center',
      color: theme.colors.subtext,
      marginTop: responsiveHeight(1),
    },

    //home screen
    search: {
      marginTop: responsiveHeight(2),
      borderRadius: 30,
      width: SCREEN_WIDTH / 1.1,
      marginBottom: responsiveHeight(1),
    },

    zip_heading: {
      fontWeight: 'bold',
      fontSize: 25,
    },

    box: {
      // marginTop: responsiveHeight(2),
      width: responsiveWidth(60),
      height: responsiveHeight(16),
      backgroundColor: '#ccc',
      marginHorizontal: 10,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 20,
      overflow: 'hidden',
    },

    product_box: {
      // marginTop: responsiveHeight(2),
      width: 148,
      height: 242,
      // backgroundColor: '#ccc',
      marginHorizontal: 10,
      // justifyContent: 'center',
      // alignItems: 'center',
      borderRadius: 20,
      overflow: 'hidden',
    },

    beverages: {
      overflow: 'hidden',
      width: 100,
      height: 110,
      // backgroundColor: '#ccc',
      marginHorizontal: 5,
      // justifyContent: 'center',
      // alignItems: 'center',
      marginTop: responsiveHeight(1),
      borderRadius: 10,
      marginLeft: 20,
    },

    most_loved: {
      fontWeight: 'bold',
      fontSize: 16,
      marginLeft: 20,
      marginBottom: 20,
    },

    bottom_bar: {
      color: theme.colors.subtext,
      justifyContent: 'space-between',
    },

    tabItem: {
      alignItems: 'center',
      justifyContent: 'center',
    },

    name: {
      fontSize: 14,
      marginTop: responsiveHeight(1),
      backgroundColor: 'red',
    },

    price: {
      fontSize: 14,
    },

    ban_card_text: {
      fontSize: 10,
    },

    bannerImageContainer: {
      width: responsiveWidth(65),
      height: responsiveHeight(20),
      backgroundColor: theme.colors.borderColor1,
    },

    text_ban_card: {
      // bottom : responsiveHeight(),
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
      // borderColor: 'red',
      // borderWidth: 3,
      // alignContent : 'flex-end',
      alignSelf: 'center',
      width: responsiveWidth(50),
      height: responsiveHeight(13),
      marginBottom: responsiveHeight(3),
    },

    ban_card_discount: {
      position: 'absolute',
      top: 80,
      // bottom: 5,
      // left: 5,
      backgroundColor: theme.colors.primary, // red-ish
      // backgroundColor: 'red',
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 25,
    },

    textContainer: {
      flex: 1,
      marginRight: 10,
    },

    // ProductCard.tsx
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

    pcImageOverlay: {
      position: 'absolute',
      right: 1,
      width: responsiveWidth(10),
      height: responsiveWidth(10),
      justifyContent: 'center',
      alignItems: 'center',
    },

    pcImageadditem: {
      position: 'absolute',
      bottom: 8,
      right: 8,
      backgroundColor: theme.colors.gradient1,
      width: responsiveWidth(6),
      height: responsiveWidth(6),
      borderRadius: responsiveWidth(3),
      justifyContent: 'center',
      alignItems: 'center',
    },

    pcWeightContainer: {
      width: responsiveWidth(25),
      height: responsiveHeight(4),

      justifyContent: 'center',
      // alignItems: 'flex-start',
      // marginTop: 6,
      padding: responsiveWidth(2),
    },

    pcTextContainer: {
      width: responsiveWidth(25),
      height: responsiveHeight(4),
      // backgroundColor: 'green',
      marginTop: responsiveHeight(1),
    },

    pcPriceContainer: {
      width: responsiveWidth(25),
      height: responsiveHeight(5),
      backgroundColor: theme.colors.primary,
      justifyContent: 'flex-end',
      alignItems: 'flex-end',
    },

    pcWeightItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: responsiveWidth(25),
      height: responsiveHeight(5),
      // backgroundColor: theme.colors.primary,
    },

    pcDiscountBadge: {
      position: 'absolute',
      bottom: 5,
      left: 5,
      backgroundColor: theme.colors.discountedPrice, // red-ish
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 25,
    },

    pcWeight: {
      backgroundColor: theme.colors.weight,
      paddingVertical: 1,
      marginRight: responsiveWidth(10),
      padding: responsiveWidth(3),
      alignSelf: 'center',
    },

    pcName: {
      paddingLeft: responsiveWidth(1.7),
      width: responsiveWidth(25),
      fontSize: responsiveFontSize(1.7),
    },

    pcPriceSection: {
      flexDirection: 'row',
      alignItems: 'center',
      // marginBottom: 8,
    },

    pcPrice: {
      // fontWeight: 'bold',
      // marginRight: 8,
      padding: responsiveWidth(1),
    },

    pcStrikePrice: {
      textDecorationLine: 'line-through',
    },

    //BeverageCard.tsx
    beverageCardContainer: {
      marginHorizontal: 10,
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
      marginBottom: responsiveHeight(2),
    },

    beverageImageBox: {
      width: responsiveWidth(25),
      height: responsiveHeight(10),
      backgroundColor: theme.colors.borderColor1,
      borderRadius: 5,
      overflow: 'hidden',
      alignItems: 'center',
      justifyContent: 'center',
    },

    beverageNameText: {
      marginTop: 6,
      fontWeight: '500',
      textAlign: 'center',
      fontSize: responsiveFontSize(1.7),
    },

    bottom: {
      position: 'absolute',
      flexDirection: 'row',
      justifyContent: 'space-around',
      // height: 90,
      alignContent: 'center',
      alignItems: 'center',
      gap: 20,
    },

    //profile page
    profile: {
      width: '100%',
      height: responsiveHeight(6),
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'red',
      marginLeft: responsiveWidth(8),
    },
    profile_email: {
      marginTop: responsiveHeight(2),
      borderRadius: 15,
      width: responsiveWidth(80),
      height: responsiveHeight(6),
      borderColor: 'red',
      borderWidth: 1,
    },

    delete_box: {
      alignItems: 'center',
      flexDirection: 'row',
      alignSelf: 'center',
      gap: 6,
      marginTop: responsiveHeight(1.5),
    },
    // SignUp Screen Styles
    main: {
      fontFamily: 'Poppins',
      alignItems: 'center',
      paddingHorizontal: responsiveWidth(5),
    },
    gradientLogo: {
      marginTop: responsiveHeight(12),
    },

    // heading: {
    //   fontSize: responsiveFontSize(3),
    //   fontWeight: 'bold',
    //   marginTop: responsiveHeight(4),
    // },
    // text: {
    //   fontSize: responsiveFontSize(2.1),
    //   width: responsiveWidth(70),
    //   marginTop: responsiveHeight(1),
    //   fontWeight: 500,
    //   textAlign: 'center',
    //   color: theme.colors.subheading,
    // },

    input: {
      borderRadius: 12,
      marginTop: responsiveHeight(5),
      width: responsiveWidth(85),
    },
    inputTitle: {
      fontSize: responsiveFontSize(2.1),
    },
    checkboxContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: responsiveHeight(3),
      height: responsiveHeight(10),
    },

    normalText: {
      fontSize: responsiveFontSize(2.1),
      color: theme.colors.black,
    },
    linkText: {
      textDecorationLine: 'underline',
      color: theme.colors.logoHeading,
    },
    // button: {
    //   fontWeight: 600,
    //   marginTop: responsiveHeight(5),
    //   // width: SCREEN_WIDTH / 1.2,
    // },

    alreadyAccount: {
      position: 'absolute',
      top: responsiveHeight(90),
      flexDirection: 'row',
      justifyContent: 'center',
    },
    // account: {
    //   flexDirection: 'row',
    //   color: theme.colors.grey1,
    //   alignSelf: 'center',
    //   fontSize: responsiveFontSize(2),
    // },
    login_link: {
      color: theme.colors.logoHeading,
      alignSelf: 'center',
      fontWeight: 'bold',
      fontSize: responsiveFontSize(2),
    },

    checkbox: {
      width: Pixelate.fontPixel(20),
      height: Pixelate.fontPixel(20),
      borderWidth: 2,
      borderColor: theme.colors.grey1,
      borderRadius: 4,
      marginRight: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    checkedBox: {
      backgroundColor: theme.colors.logoHeading,
      borderColor: 'transparent',
    },
    checkmark: {
      color: theme.colors.primary,
      fontSize: responsiveFontSize(1.3),
    },

    // Verify Otp Screen Styles

    headerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      width: SCREEN_WIDTH,
      marginTop: responsiveHeight(11),
    },
    backButton: {
      position: 'absolute',
      left: 25,
      width: 40,
      height: 40,
      alignItems: 'flex-start',
      justifyContent: 'center',
    },

    otpInputContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: responsiveHeight(3),
      width: responsiveWidth(85),
      alignSelf: 'center',
    },
    otpInput: {
      height: responsiveHeight(6),
      width: responsiveWidth(11),
      fontSize: responsiveFontSize(2.1),
      textAlign: 'center',
      borderWidth: 1,
      borderColor: theme.colors.optinput,
      borderRadius: 10,
      fontWeight: 'bold',
    },

    otpTimerContainer: {
      flexDirection: 'row',
      width: responsiveWidth(80),
      justifyContent: 'space-between',
      marginTop: 50,
    },

    // Create Password

    subHeading: {
      fontSize: responsiveFontSize(2.1),
      width: responsiveWidth(80),
      marginTop: responsiveHeight(1),
      fontWeight: 500,
      textAlign: 'center',
      color: theme.colors.subheading,
    },

    //Create Account

    mobileContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: SCREEN_WIDTH / 1.15,
      paddingHorizontal: responsiveWidth(1),
      marginTop: responsiveHeight(3.2),
    },

    dropdown: {
      height: responsiveHeight(6),
      paddingHorizontal: Pixelate.pixelSizeHorizontal(4),
      width: responsiveWidth(Platform.OS === 'ios' ? 27 : 28),
      fontSize: responsiveFontSize(2.1),
      borderWidth: 1,
      borderColor: theme.colors.optinput,
      borderRadius: 10,
    },
    phoneinput: {
      flex: 1,
      marginLeft: responsiveWidth(2),
    },

    //Add Address Styles

    addressDropdown: {
      width: responsiveWidth(85),
      height: responsiveHeight(6),
      fontSize: responsiveFontSize(2.1),
      borderWidth: 1,
      borderColor: theme.colors.optinput,
      borderRadius: 10,
      paddingLeft: Pixelate.pixelSizeHorizontal(10),
      paddingRight: Pixelate.pixelSizeHorizontal(10),
      marginTop: responsiveHeight(3.5),
      fontWeight: 'bold',
    },
  });
};
