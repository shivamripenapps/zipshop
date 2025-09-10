import React, { useEffect, useRef } from 'react';
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  Animated,
  Platform,
} from 'react-native';
import {
  check,
  request,
  openSettings,
  RESULTS,
  PERMISSIONS,
} from 'react-native-permissions';
import Geolocation from 'react-native-geolocation-service';
import { AllowLocation, ArrowLeft } from '@icons';
import { CommonButton, CommonImage, CommonText } from '@components';
import { useLocationPermissionModalStyles } from './style';
import { Pixelate } from '@utils';
import { useTheme } from '@themes';

type Props = {
  visible: boolean;
  onGranted?: (coords: { lat: number; lng: number } | null) => void;
  onDismiss?: () => void;
};

const ANDROID = PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
const IOS = PERMISSIONS.IOS.LOCATION_WHEN_IN_USE;

export function LocationPermissionModal({
  visible,
  onGranted,
  onDismiss,
}: Props) {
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

  const askPermission = async () => {
    const perm = Platform.select({ ios: IOS, android: ANDROID })!;
    try {
      const status = await check(perm);
      let next = status;
      if (status === RESULTS.DENIED) {
        next = await request(perm);
      } else if (status === RESULTS.BLOCKED) {
        await openSettings();
        return;
      }

      if (next === RESULTS.GRANTED || next === RESULTS.LIMITED) {
        Geolocation.getCurrentPosition(
          pos => {
            onGranted?.({
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
            });
            onDismiss?.();
          },
          _err => {
            onGranted?.(null);
            onDismiss?.();
          },
          { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
        );
      } else {
        onDismiss?.();
      }
    } catch {
      onDismiss?.();
    }
  };

  const styles = useLocationPermissionModalStyles();
  const { theme } = useTheme();

  return (
    <Modal
      visible={visible}
      animationType="none"
      transparent
      statusBarTranslucent>
      <Animated.View style={[styles.backdrop, { opacity }]} />
      <View style={styles.centerWrap}>
        <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
          <CommonImage
            sourceType="localSvg"
            svgSource="allow_location"
            width={37}
            height={37}
            moreStyles={styles.iconWrap}
          />

          <CommonText
            content="Allow Location"
            size={Pixelate.fontPixel(20)}
            color={theme.colors.textMain}
            moreStyle={styles.title}
          />
          <CommonText
            content={`To ensure a seamless and efficient\nexperience, allow us access to your location`}
            size={Pixelate.fontPixel(13)}
            color={theme.colors.subtext}
            lineHeight={20}
            moreStyle={styles.body}
          />

          <CommonButton
            label="Allow Location"
            onPress={askPermission}
            textColor="white"
            textSize={Pixelate.fontPixel(16)}
            moreButtonStyle={styles.primaryBtn}
          />

          <Pressable onPress={onDismiss} hitSlop={10}>
            <CommonText
              content="Maybe later"
              size={Pixelate.fontPixel(16)}
              color={theme.colors.upload_button}
              moreStyle={styles.secondary}
            />
          </Pressable>
        </Animated.View>
      </View>
    </Modal>
  );
}
