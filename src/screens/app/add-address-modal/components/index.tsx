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
import { useAddAddressWithMapModalStyles } from './style';

type AddAddressModalProps = {
  visible: boolean;
  onClose: () => void;
};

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

  const styles = useAddAddressWithMapModalStyles();
  const { theme } = useTheme();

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
            <MapView style={styles.map}>
              <Marker coordinate={{ latitude: 28.63, longitude: 77.38 }} />
            </MapView>

            <GestureDetector gesture={panGesture}>
              <Animated.View style={[styles.addressSection, animatedStyle]}>
                <View style={styles.down} />
                <View style={styles.addressContainer}>
                  <View style={styles.addressBox}>
                    <CommonText
                      content="63, Noida Road"
                      size={Pixelate.fontPixel(15)}
                      color={theme.colors.black}
                      moreStyle={styles.addressTitle}
                    />
                    <CommonText
                      content="D Blok, sector 63, Noida, Uttar Pradesh, India"
                      size={Pixelate.fontPixel(13)}
                      color={theme.colors.productDescription}
                    />
                  </View>

                  <Pressable style={styles.changeButton}>
                    <CommonText
                      content="Change"
                      size={Pixelate.fontPixel(14)}
                      color={theme.colors.delete_acc}
                    />
                  </Pressable>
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
                <CommonText
                  content="Save as"
                  size={Pixelate.fontPixel(14)}
                  color={theme.colors.text2}
                  moreStyle={styles.saveAsLabel}
                />
                <View style={styles.saveAsContainer}>
                  {selectedLabel === 'Home' ? (
                    <CommonButton
                      label={'Home'}
                      onPress={() => setSelectedLabel('Office')}
                      width={SCREEN_WIDTH / 4}
                      height={40}
                      textSize={Pixelate.fontPixel(15)}
                      textColor={theme.colors.primary}
                      moreButtonStyle={styles.btn}
                    />
                  ) : (
                    <Pressable
                      onPress={() => setSelectedLabel('Home')}
                      style={[styles.button]}>
                      <CommonText
                        content="Home"
                        size={Pixelate.fontPixel(15)}
                        color={theme.colors.text2}
                      />
                    </Pressable>
                  )}
                  {selectedLabel === 'Office' ? (
                    <CommonButton
                      label={'Office'}
                      onPress={() => setSelectedLabel('Home')}
                      width={SCREEN_WIDTH / 4}
                      height={40}
                      textSize={Pixelate.fontPixel(16)}
                      textColor={theme.colors.primary}
                      moreButtonStyle={styles.btn}
                    />
                  ) : (
                    <Pressable
                      onPress={() => setSelectedLabel('Office')}
                      style={[styles.button]}>
                      <CommonText
                        content="Office"
                        size={Pixelate.fontPixel(15)}
                        color={theme.colors.text2}
                      />
                    </Pressable>
                  )}
                </View>

                <CommonButton
                  label={'Save Address'}
                  onPress={() => {}}
                  width={responsiveWidth(90)}
                  height={responsiveHeight(6)}
                  textSize={Pixelate.fontPixel(16)}
                  textColor={theme.colors.primary}
                />
              </Animated.View>
            </GestureDetector>
          </View>
        </View>
      </View>
    </Modal>
  );
};
