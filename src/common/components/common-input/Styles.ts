import { useTheme } from '@themes';
import { StyleSheet } from 'react-native';
import {
  responsiveHeight,
  Pixelate,
  SCREEN_WIDTH,
  responsiveWidth,
} from '@utils';

export const useInpuptStyles = () => {
  const { theme } = useTheme();
  const colors = theme.colors;

  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      //borderWidth: 1,
      borderRadius: Pixelate.widthNormalizer(8),
      //borderColor: colors.black,
      width: SCREEN_WIDTH / 1.12,
      height: Pixelate.heightNormalizer(58),
      alignSelf: 'center',
      overflow: 'hidden',
      backgroundColor: colors.transparent0,
    },
    leftContainer: {
      width: SCREEN_WIDTH / 1.128,
      height: Pixelate.heightNormalizer(56),
      borderRadius: Pixelate.heightNormalizer(7),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-start',
      backgroundColor: colors.primary,
    },
    textInputContainer: {
      flex: 1,
      height: '100%',
      color: colors.transparent0,
    },
    textInputContainerLeft: {
      marginLeft: responsiveHeight(1.5),
      height: responsiveHeight(6),
    },
    rightContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      width: responsiveHeight(4),
      height: responsiveHeight(4),
    },
    errorText: {
      width: '90%',
      marginLeft: responsiveHeight(3),
      marginTop: responsiveHeight(0.5),
    },
    disabledContainer: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: colors.transparent8,
    },
    leftIconContainer: {
      marginHorizontal: 10,
    },
    rightIconContainer: {
      marginRight: responsiveWidth(7),
    },

    // CommonOtpInput.tsx
    otpContainer1: {
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
      marginTop: Pixelate.heightNormalizer(5),
      marginLeft: Pixelate.widthNormalizer(20),
    },
    otpContainer2: {
      paddingVertical: Pixelate.heightNormalizer(10),
      paddingHorizontal: Pixelate.widthNormalizer(12),
      borderRadius: Pixelate.widthNormalizer(6),
      borderColor: colors.primary,
      borderWidth: Pixelate.widthNormalizer(1),
      marginRight: Pixelate.widthNormalizer(5),
      textAlign: 'center',
      color: colors.black,
    },
    otpInputFocused: {
      borderColor: colors.primary,
    },
    otpInputFilled: {
      borderColor: colors.primary,
    },
    otpInputError: {
      borderColor: colors.error,
    },
  });
};
