import React from 'react';
import { Modal, View, Text, Pressable } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import { SuccessTick } from '@icons';
import { usePaymentSuccessModalStyles } from './style';
import { CommonButton, CommonImage, CommonText } from '@components';
import { Pixelate, SCREEN_WIDTH } from '@utils';
import { useTheme } from '@themes';

type PaymentSuccessModalProps = {
  visible: boolean;
  amount: number;
  onClose: () => void;
};

export function PaymentSuccessModal({
  visible,
  amount,
  onClose,
}: PaymentSuccessModalProps) {
  const styles = usePaymentSuccessModalStyles();
  const { theme } = useTheme();
  return (
    <Modal
      animationType="fade"
      transparent
      visible={visible}
      statusBarTranslucent>
      <View style={styles.container}>
        <BlurView
          style={styles.blur}
          blurType={'dark'}
          blurAmount={6}
          reducedTransparencyFallbackColor="rgba(0,0,0,0.5)"
        />

        <View style={styles.dimOverlay} />

        <View style={styles.iconContainer}>
          <View style={styles.iconBackground}>
            <CommonImage
              sourceType="localSvg"
              svgSource={'success_tick'}
              width={40}
              height={40}
            />
          </View>
        </View>
        <View style={styles.modalBox}>
          <CommonText
            content="Payment Successful"
            size={Pixelate.fontPixel(18)}
            color={theme.colors.text2}
            moreStyle={styles.title}
          />
          <CommonText
            content={`Successfully Paid ₹${amount}`}
            size={Pixelate.fontPixel(15)}
            color={theme.colors.productDescription}
            moreStyle={styles.subtitle}
          />
          <CommonButton
            onPress={onClose}
            label="Ok"
            textSize={Pixelate.fontPixel(16)}
            textColor={theme.colors.primary}
            width={SCREEN_WIDTH / 3.5}
            moreButtonStyle={styles.okButton}
          />
        </View>
      </View>
    </Modal>
  );
}
