import React from 'react';
import { Modal, View, Pressable, Platform } from 'react-native';
import { useProductBottomModalStyles } from './style';
import { CommonText, CartSuggest, CommonImage } from '@components';
import { Pixelate } from '@utils';
import { useTheme } from '@themes';

import { BlurView } from '@react-native-community/blur';

type Props = {
  visible: boolean;
  onClose: () => void;
};

export function ProductBottomModal({ visible, onClose }: Props) {
  const styles = useProductBottomModalStyles();
  const { theme } = useTheme();

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      statusBarTranslucent
      onRequestClose={onClose}>
      <View style={styles.container}>
        <BlurView
          style={styles.blur}
          blurType={'dark'}
          blurAmount={1}
          reducedTransparencyFallbackColor="rgba(0,0,0,0.5)"
        />

        <View style={styles.dimOverlay} pointerEvents="none" />

        <Pressable style={styles.backdropTouchable} onPress={onClose} />

        <View style={styles.centerWrap} pointerEvents="box-none">
          <Pressable style={styles.closeButton} onPress={onClose}>
            <CommonImage
              sourceType="localSvg"
              svgSource={'close'}
              width={20}
              height={20}
            />
          </Pressable>

          <View style={styles.card} pointerEvents="auto">
            <CommonText
              content={'India gate gold standard\nclassic basmati rice'}
              size={Pixelate.fontPixel(24)}
              moreStyle={styles.title}
            />

            <CartSuggest
              source="https://picsum.photos/id/1/200/300"
              weight="5 Kg"
              price="₹416"
            />
            <CartSuggest
              source="https://picsum.photos/id/1/200/300"
              weight="10 Kg"
              price="₹832"
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}
