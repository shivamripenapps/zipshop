import React, { useEffect, useRef } from 'react';
import { Modal, View, Text, Animated } from 'react-native';
import { useLocationPermissionModalStyles } from './style';
import { BevarageCard } from '@components';
import { CartSuggest } from './CartSuggest';

type Props = {
  visible: boolean;
};

export function ProductBottomSheet({ visible }: Props) {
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

  const styles = useLocationPermissionModalStyles();

  return (
    <Modal
      visible={visible}
      animationType="none"
      transparent
      statusBarTranslucent>
      <Animated.View style={[styles.backdrop, { opacity }]} />
      <View style={styles.centerWrap}>
        <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
          <Text style={styles.title}>
            India gate gold standard{'\n'}classic basmati rice
          </Text>
          <CartSuggest />  
        </Animated.View>
      </View>
    </Modal>
  );
}
