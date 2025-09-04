import React, { useEffect, useRef } from 'react';
import { Modal, View, Text, Animated } from 'react-native';
import { useProductBottomModalStyles } from './style';
import { CommonText, CartSuggest, CommonImage } from '@components';
import { Pixelate } from '@utils';
import { useTheme } from '@themes';
import { Close } from '@icons';

type Props = {
  visible: boolean;
};

export function ProductBottomModal({ visible }: Props) {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          useNativeDriver: true,
          friction: 8,
        }),
      ]).start();
    } else {
      opacity.setValue(0);
      scale.setValue(0.95);
    }
  }, [visible, opacity, scale]);

  const styles = useProductBottomModalStyles();
  const { theme } = useTheme();

  return (
    <Modal
      visible={visible}
      animationType="none"
      transparent
      statusBarTranslucent>
      <Animated.View style={[styles.backdrop, { opacity }]} />
      <View style={styles.centerWrap}>
        <View style={styles.closeButton}>
          <CommonImage
            sourceType="localSvg"
            svgSource={'close'}
            width={20}
            height={20}
          />
        </View>

        <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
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
        </Animated.View>
      </View>
    </Modal>
  );
}
