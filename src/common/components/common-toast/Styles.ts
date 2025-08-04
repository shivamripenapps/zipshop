import { Pixelate } from '@utils';
import { useTheme } from '@themes';
import { StyleSheet } from 'react-native';

export const useToasterStyles = () => {
  const { theme } = useTheme();
  const colors = theme.colors;

  return StyleSheet.create({
    mainContainer: {
      ...StyleSheet.absoluteFillObject,
      zIndex: 99,
      backgroundColor: colors.transparent0,
      flex: 1,
      justifyContent: 'flex-end',
    },
    toastContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderTopEndRadius: Pixelate.widthNormalizer(15),
      borderBottomEndRadius: Pixelate.widthNormalizer(15),
      borderTopStartRadius: Pixelate.widthNormalizer(15),
      borderBottomStartRadius: Pixelate.widthNormalizer(15),
      width: Pixelate.screenWidth / 1.11,
      paddingVertical: Pixelate.heightNormalizer(15),
      marginBottom: Pixelate.heightNormalizer(70),
      borderRadius: Pixelate.widthNormalizer(5),
      backgroundColor: colors.septenary,
      alignSelf: 'center',
      overflow: 'hidden',
    },
    toastContainerPosition: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginLeft: Pixelate.widthNormalizer(10),
    },
    toastContentContainer: { marginHorizontal: Pixelate.widthNormalizer(15) },
    toastTitle: {
      width: Pixelate.screenWidth / 1.35,
    },
    toastMessage: {
      marginTop: Pixelate.heightNormalizer(6),
    },
    toastCloseButton: {
      position: 'absolute',
      right: Pixelate.widthNormalizer(12),
      top: Pixelate.heightNormalizer(15),
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
};
