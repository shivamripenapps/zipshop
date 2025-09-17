import React from 'react';
import { View, Text, Pressable, StyleSheet, Linking } from 'react-native';
import { useContactUsStyles } from './style';
import { CommonText } from '@components';
import { Pixelate } from '@utils';
import { useTheme } from '@themes';

type SupportCardProps = {
  title: string;
  label1: string;
  value1: string;
  label2: string;
  value2: string;
};

export function SupportCard({
  title,
  label1,
  value1,
  label2,
  value2,
}: SupportCardProps) {
  const styles = useContactUsStyles();
  const { theme } = useTheme();
  return (
    <View style={styles.card}>
      <CommonText
        content={title}
        size={Pixelate.fontPixel(15)}
        moreStyle={styles.title}
      />
      <View style={styles.separator} />
      <CommonText
        content={label1}
        size={Pixelate.fontPixel(13)}
        color={theme.colors.denary}
        moreStyle={styles.label}
      />

      <CommonText
        content={value1}
        size={Pixelate.fontPixel(15)}
        color={theme.colors.upload_button}
        moreStyle={styles.link}
      />

      <CommonText
        content={label2}
        size={Pixelate.fontPixel(13)}
        color={theme.colors.denary}
        moreStyle={styles.label}
      />

      <CommonText
        content={value2}
        size={Pixelate.fontPixel(15)}
        color={theme.colors.deminBlue}
        moreStyle={styles.info}
      />
    </View>
  );
}
