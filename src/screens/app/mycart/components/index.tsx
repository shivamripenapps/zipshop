import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  GestureResponderEvent,
} from 'react-native';
import { useCartProductItemStyles } from './style';
import { CommonImage, CommonText } from '@components';
import { useTheme } from '@themes';
import { Pixelate } from '@utils';
import LinearGradient from 'react-native-linear-gradient';
type Props = {
  index: number;
  arrLen: number;
  image: string;
  title: string;
  weight?: string;
  price: number;
  oldPrice?: number;
  quantity: number;
  onIncrease: (e?: GestureResponderEvent) => void;
  onDecrease: (e?: GestureResponderEvent) => void;
  onRemove: () => void;
  moreStyle?: any;
};

export default function CartProductItem({
  index,
  arrLen,
  image = '',
  title,
  weight,
  price,
  oldPrice,
  quantity,
  onIncrease,
  onDecrease,
  onRemove,
  moreStyle,
}: Props) {
  const styles = useCartProductItemStyles();
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.container,
        index !== arrLen - 1 && { borderBottomWidth: 1 },
        moreStyle,
      ]}>
      <Pressable onPress={onRemove} style={styles.closeBtn} hitSlop={8}>
        <CommonImage
          sourceType="localSvg"
          svgSource="close"
          width={20}
          height={20}
          color={theme.colors.subtext}
        />
      </Pressable>

      <View style={styles.imageCard}>
        <CommonImage
          sourceType="url"
          source={image}
          width={50}
          height={60}
          resizeMode="cover"
        />
      </View>

      <View style={styles.body}>
        <CommonText
          content={title}
          numberOfLines={2}
          color={theme.colors.textMain}
          size={Pixelate.fontPixel(14)}
          moreStyle={styles.title}
        />
        <CommonText
          content={weight}
          numberOfLines={2}
          color={theme.colors.subtext}
          size={Pixelate.fontPixel(11)}
          moreStyle={styles.weight}
        />

        <View style={styles.priceRow}>
          <CommonText
            content={'\u20B9' + price}
            size={Pixelate.fontPixel(15)}
            color={theme.colors.textMain}
            moreStyle={styles.price}
          />
          <CommonText
            content={'\u20B9' + oldPrice}
            size={Pixelate.fontPixel(14)}
            color={theme.colors.subtext}
            moreStyle={styles.oldPrice}
          />
        </View>
      </View>

      <View style={styles.right}>
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          colors={[theme.colors.gradient1, theme.colors.gradient2]}
          style={styles.qtyContainer}>
          <View style={styles.qtyBox}>
            <Pressable onPress={onDecrease}>
              <Text style={styles.qtyBtnText}>−</Text>
            </Pressable>

            <CommonText
              content2={quantity}
              size={Pixelate.fontPixel(14)}
              color={theme.colors.gradient1}
              moreStyle={styles.qtyText}
            />

            <Pressable onPress={onIncrease}>
              <Text style={styles.qtyBtnText}>+</Text>
            </Pressable>
          </View>
        </LinearGradient>
      </View>
    </View>
  );
}
