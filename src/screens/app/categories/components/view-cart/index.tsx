import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { useViewCartButtonStyles } from './style';
import { CommonImage, CommonText } from '@components';
import { useTheme } from '@themes';
import { useNavs } from '@hooks';

export const ViewCartButton = () => {
  const { theme } = useTheme();
  const styles = useViewCartButtonStyles();
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <CommonImage
          sourceType="localSvg"
          svgSource={'view_cart'}
          width={20}
          height={20}
        />
      </View>

      <View style={styles.textContainer}>
        <CommonText
          content="View Cart"
          size={16}
          color={theme.colors.primary}
          moreStyle={styles.title}
        />
        <CommonText
          content="4 Items"
          size={12}
          color={theme.colors.primary}
          moreStyle={styles.subtitle}
        />
      </View>

      <Pressable
        onPress={() => {
          useNavs.navigate('MyCart');
        }}>
        <View style={styles.arrowIcon}>
          <CommonImage
            sourceType="localSvg"
            svgSource={'right_arrow_white'}
            width={15}
            height={15}
          />
        </View>
      </Pressable>
    </View>
  );
};
