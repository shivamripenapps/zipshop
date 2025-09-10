import { Platform, StyleSheet } from 'react-native';
import { useTheme } from '@themes';
import { responsiveHeight, responsiveWidth, SCREEN_WIDTH } from '@utils';

export const ReferEarnStyles = () => {
  const { theme } = useTheme();

  return StyleSheet.create({
    container: {
      flex: 1,
      width: '100%',
      height: responsiveHeight(16),
    },
    content: {
      marginTop: responsiveHeight(2),
      height: responsiveHeight(8),
      marginLeft: responsiveWidth(5),
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: SCREEN_WIDTH / 1.12,
    },
    referContainer: {
      alignSelf: 'center',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: theme.colors.primary,
      height: responsiveHeight(8),
      width: SCREEN_WIDTH / 1.12,
      borderRadius: 10,
      shadowColor: theme.colors.black,
      shadowOpacity: 0.1,
      shadowOffset: { width: 0, height: 5 },
      shadowRadius: 4,
      elevation: 5,
      marginTop: responsiveHeight(-4.5),
    },
    referDisplay: {
      backgroundColor: theme.colors.transparent0,
      paddingLeft: responsiveWidth(5),
      width: SCREEN_WIDTH / 1.1,
      height: responsiveHeight(1),
      marginLeft: 0,
    },
    moneyContainer: {
      flexDirection: 'row',
      paddingHorizontal: responsiveWidth(5),
    },
    linear: {
      width: responsiveWidth(10),
      height: responsiveWidth(10),
      borderRadius: responsiveWidth(5),
      backgroundColor: theme.colors.transparent0,
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: responsiveWidth(35),
    },
    container2: {
      marginVertical: responsiveHeight(3),
      width: SCREEN_WIDTH / 1.12,
      alignItems: 'center',
      justifyContent: 'center',
    },
    gradient_container: {
      width: SCREEN_WIDTH / 1.12,
      marginTop: responsiveHeight(1.5),
      marginBottom: responsiveHeight(3),
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: responsiveWidth(0.5),
      borderRadius: 10,
    },

    line: {
      marginVertical: responsiveHeight(4),
      width: 2,
      height: responsiveHeight(5),
      backgroundColor: theme.colors.line,
    },
    button: {
      width: responsiveWidth(90),
      height: responsiveHeight(5.5),
      backgroundColor: theme.colors.button,
      borderRadius: 12,
    },
    buttonText: {
      marginVertical: responsiveHeight(1.5),
      marginHorizontal: responsiveWidth(32),
    },
    referralCodeBox: {
      alignItems: 'center',
      width: '100%',
    },
    codeBox: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-evenly',
      marginVertical: responsiveHeight(2),
      borderWidth: 1,
      borderStyle: 'dashed',
      flex: 1,
      width: '40%',
      height: responsiveHeight(7),
      borderColor: theme.colors.optinput,
    },
    linear_refer: {
      flexDirection: 'row',
      justifyContent: 'space-evenly',
      gap: 22,
      paddingHorizontal: responsiveHeight(1),
    },
    links: {
      flexDirection: 'column',
      gap: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    link_text: {
      textAlign: 'center',
      justifyContent: 'center',
    },
    subheading: {
      marginTop: responsiveHeight(2),
    },
    referral: {
      textAlign: 'center',
    },
    share_earn: {
      flexDirection: 'column',
    },
    giftView: {
      position: 'relative',
      width: 80,
      height: 80,
    },
    giftimage: {
      alignSelf: 'center',
      marginTop: 10,
    },
    totalReward: {
      flexDirection: 'column',
      marginLeft: 10,
    },
    totalReward_text: {
      marginBottom: responsiveHeight(0.5),
    },
    referFriend: {
      textAlign: 'center',
    },
  });
};
