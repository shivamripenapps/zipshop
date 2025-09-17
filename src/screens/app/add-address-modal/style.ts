import { useTheme } from '@themes';
import {
  Pixelate,
  responsiveHeight,
  responsiveWidth,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
} from '@utils';
import { StyleSheet } from 'react-native';

export const useAddAddressModalStyles = () => {
  const { theme } = useTheme();
  return StyleSheet.create({
    mainContainer: {
      flex: 1,
    },

    dimOverlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0, 0, 0, 0.79)',
    },
    backdropTouchable: {
      ...StyleSheet.absoluteFillObject,
    },
    container: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    closeButton: {
      height: 35,
      width: 35,
      backgroundColor: theme.colors.primary,
      borderRadius: '50%',
      alignSelf: 'flex-end',
      marginRight: 20,
      marginBottom: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    card: {
      backgroundColor: theme.colors.primary,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      paddingTop: responsiveHeight(2),
      height: SCREEN_HEIGHT / 1.14,
      alignItems: 'center',
    },

    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: theme.colors.grey2,
      height: Pixelate.fontPixel(47),
      borderRadius: 12,
      paddingHorizontal: Pixelate.fontPixel(17),
      width: SCREEN_WIDTH / 1.12,
    },
    searchIcon: {
      marginRight: Pixelate.fontPixel(12),
    },
    searchInput: {
      flex: 1,
      fontSize: Pixelate.fontPixel(16),
      paddingVertical: 0,
    },
    currentLocationButton: {
      flexDirection: 'row',
      alignItems: 'center',
      height: Pixelate.fontPixel(47),
      paddingHorizontal: Pixelate.fontPixel(17),
      width: SCREEN_WIDTH / 1.12,
      marginTop: responsiveHeight(1.5),
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.profile,
    },
    locationIcon: {
      marginRight: Pixelate.fontPixel(12),
    },

    recentSection: {
      flex: 1,
      width: SCREEN_WIDTH / 1.12,
      paddingTop: responsiveHeight(2),
    },
    recentItemIconContainer: {
      // backgroundColor: 'red',
      width: SCREEN_WIDTH / 8,
    },

    recentTitle: {
      marginBottom: 16,
    },
    emptyState: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 60,
    },
    emptyStateText: {
      fontSize: Pixelate.fontPixel(16),
      color: '#999999',
    },
    recentItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 16,
      borderBottomWidth: 1,
      borderBottomColor: '#f0f0f0',
    },
    recentItemText: {
      flex: 1,
      marginLeft: responsiveWidth(3),
    },
    recentItemName: {
      fontWeight: '500',
      marginBottom: responsiveHeight(0.5),
    },
    recentItemAddress: {
      letterSpacing: -1,
    },
  });
};
