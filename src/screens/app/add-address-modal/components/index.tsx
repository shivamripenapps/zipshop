import { CommonButton, CommonImage, CommonText } from '@components';
import { useTheme } from '@themes';
import {
  Pixelate,
  responsiveHeight,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
  responsiveWidth,
} from '@utils';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Modal,
  TouchableOpacity,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

type AddAddressModalProps = {
  visible: boolean;
  onClose: () => void;
  initialAddress: string;
  detailedAddress: string;
  initialHouseNumber?: string;
  initialPlaceName?: string;
  onSave: (data: {
    houseNumber: string;
    placeName: string;
    label: string;
  }) => void;
};

// eslint-disable-next-line react-hooks/rules-of-hooks
const { theme } = useTheme();

export const AddAddressWithMapModal: React.FC<AddAddressModalProps> = ({
  visible,
  onClose,
}) => {
  const [selectedLabel, setSelectedLabel] = useState<'Home' | 'Office'>('Home');
  const translateY = useSharedValue(0);
  const panGesture = Gesture.Pan()
    .onUpdate(event => {
      if (event.translationY > 0) {
        translateY.value = event.translationY;
      }
    })
    .onEnd(() => {
      translateY.value = withSpring(0);
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      statusBarTranslucent
      onRequestClose={onClose}>
      <View style={styles.mainContainer}>
        <View style={styles.dimOverlay} pointerEvents="none" />
        <View style={styles.container} pointerEvents="box-none">
          <Pressable style={styles.closeButton} onPress={onClose}>
            <CommonImage
              sourceType="localSvg"
              svgSource={'close'}
              width={20}
              height={20}
            />
          </Pressable>
          <View style={styles.card}>
            <MapView
              style={{
                ...StyleSheet.absoluteFillObject,
              }}>
              <Marker coordinate={{ latitude: 28.63, longitude: 77.38 }} />
            </MapView>

            <GestureDetector gesture={panGesture}>
              <Animated.View style={[styles.addressContainer, animatedStyle]}>
                <View style={styles.down} />
                <View
                  style={{
                    flexDirection: 'row',
                    marginTop: 20,
                    alignSelf: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                  }}>
                  <View style={{ width: '60%' }}>
                    <Text style={styles.addressTitle}>63, Noida Road</Text>
                    <Text style={styles.addressSubtitle}>
                      D Blok, sector 63, Noida, Uttar Pradesh, India
                    </Text>
                  </View>

                  <TouchableOpacity style={styles.changeButton1}>
                    <Text style={styles.changeButtonText1}>Change</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.separator} />

                <TextInput
                  style={styles.input}
                  value={'H-143'}
                  editable={false}
                />
                <TextInput
                  style={styles.input}
                  value={'Ananda Dairy'}
                  editable={false}
                />

                <Text style={styles.saveAsLabel}>Save as</Text>
                <View style={styles.saveAsContainer}>
                  {selectedLabel === 'Home' ? (
                    <CommonButton
                      label={'Home'}
                      onPress={() => setSelectedLabel('Office')}
                      width={responsiveWidth(30)}
                      height={responsiveHeight(5.5)}
                      textSize={Pixelate.fontPixel(16)}
                      textColor="#fff"
                      moreButtonStyle={{ borderRadius: 50 }}
                    />
                  ) : (
                    <Pressable
                      onPress={() => setSelectedLabel('Home')}
                      style={[styles.button]}>
                      <Text style={[styles.text, styles.unselectedText]}>
                        Home
                      </Text>
                    </Pressable>
                  )}
                  {selectedLabel === 'Office' ? (
                    <CommonButton
                      label={'Office'}
                      onPress={() => setSelectedLabel('Home')}
                      width={responsiveWidth(30)}
                      height={responsiveHeight(5.5)}
                      textSize={Pixelate.fontPixel(16)}
                      textColor="#fff"
                      moreButtonStyle={{ borderRadius: 50 }}
                    />
                  ) : (
                    <Pressable
                      onPress={() => setSelectedLabel('Office')}
                      style={[styles.button]}>
                      <Text style={[styles.text, styles.unselectedText]}>
                        Office
                      </Text>
                    </Pressable>
                  )}
                </View>

                <CommonButton
                  label={'Save Address'}
                  onPress={() => {}}
                  width={responsiveWidth(90)}
                  height={responsiveHeight(6)}
                  textSize={Pixelate.fontPixel(16)}
                  textColor="#fff"
                />
              </Animated.View>
            </GestureDetector>
          </View>
        </View>
      </View>
    </Modal>
  );
};
const styles = StyleSheet.create({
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
    // paddingTop: responsiveHeight(2),
    height: SCREEN_HEIGHT / 1.14,
    alignItems: 'center',
    zIndex: 1,
    overflow: 'hidden',
  },
  down: {
    height: 4,
    backgroundColor: '#C4C4C4',
    width: '25%',
    borderRadius: 2,
    marginBottom: 10,
    alignSelf: 'center',
  },
  addressContainer: {
    backgroundColor: '#ffffffff',
    padding: 20,
    borderRadius: 25,
    width: '100%',
    height: '60%',
    position: 'absolute',
    bottom: 0,
    shadowColor: '#000',
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 5,
  },
  addressTitle: {
    fontSize: 16,
    marginBottom: 4,
    color: '#000000',
  },
  addressSubtitle: {
    fontSize: 14,
    color: '#737B8B',
    marginBottom: 16,
  },
  changeButton1: {
    width: 94,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffe5e5',
    borderRadius: 8,
  },

  changeButtonText1: {
    fontSize: 16,
    color: '#F2534A',
    fontWeight: '500',
  },

  separator: {
    height: 1,
    backgroundColor: theme.colors.cartSeparator,
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#EFEFEF',
    width: '100%',
    height: 50,
    borderRadius: 30,
    padding: 20,
    marginBottom: 12,
  },
  saveAsLabel: {
    fontSize: 16,
    color: '#141448',
    marginBottom: 8,
  },
  saveAsContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },

  button: {
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 20,
    marginHorizontal: 5,
    borderWidth: 1,
    backgroundColor: '#FFFFFF',
    borderColor: '#D1D1D1',
    justifyContent: 'center',
    alignItems: 'center',
  },

  text: {
    fontSize: 16,
    textAlign: 'center',
  },
  unselectedText: {
    color: '#000000',
  },
});
