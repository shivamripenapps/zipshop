import { StyleSheet, Platform, StatusBar } from 'react-native';
import { useTheme } from '@themes';
import { responsiveHeight, responsiveWidth } from '@utils';

export const useMyDialogStyles = () => {
  const { theme } = useTheme();
  return StyleSheet.create({
    blur: {
      ...StyleSheet.absoluteFillObject,
    },
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
    curveSvg: {
      position: 'absolute',
      top: -responsiveHeight(4.9),
      borderRadius: 30,
    },
    container: {
      width: responsiveWidth(100),
      height: responsiveWidth(45),
      backgroundColor: 'white',
      alignItems: 'center',
      paddingHorizontal: 20,
    },
    iconWrapper: {
      marginTop: -40,
      position: 'absolute',
      top: -responsiveHeight(5),
      width: responsiveWidth(18),
      height: responsiveWidth(18),
      borderRadius: responsiveWidth(9),
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 6,
    },
    title: {
      fontSize: 18,
      textAlign: 'center',
      marginTop: responsiveHeight(2),
      marginBottom: responsiveHeight(2),
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
    },
    button: {
      flex: 1,
      marginHorizontal: responsiveWidth(2),
      borderRadius: 12,
      overflow: 'hidden',
    },
    yesButton: {
      borderWidth: 1,
      borderColor: theme.colors.yesbutton,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: responsiveHeight(1),
      height: responsiveHeight(6),
    },
    btnText: {
      fontSize: 16,
      fontWeight: 'bold',
    },
    noButton: {
      height: responsiveHeight(6),
      // paddingVertical: responsiveHeight(1),
    },
  });
};
