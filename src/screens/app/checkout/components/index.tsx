import React from 'react';
import { View, Pressable } from 'react-native';
import { useCheckoutProductItemStyles } from './style';
import { CommonImage, CommonText } from '@components';
import { useTheme } from '@themes';
import { Pixelate } from '@utils';
type Props = {
  image: string;
  title: string;
  weight?: string;
  price: number;
  oldPrice?: number;
  quantity: number;
  onRemove: () => void;
  moreStyle?: any;
};

export default function CheckoutProductItem({
  image = '',
  title,
  weight,
  price,
  oldPrice,
  quantity,
  onRemove,
  moreStyle,
}: Props) {
  const styles = useCheckoutProductItemStyles();
  const { theme } = useTheme();

  return (
    <View style={[styles.container, moreStyle]}>
      <Pressable onPress={onRemove} style={styles.deleteBtn}>
        <CommonImage
          sourceType="localSvg"
          svgSource="delete"
          width={20}
          height={20}
          color={theme.colors.subtext}
        />
      </Pressable>

      <View style={styles.imageCard}>
        <CommonImage
          sourceType="url"
          source={image}
          width={60}
          height={70}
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
        <CommonText
          content={'Quantity : ' + quantity}
          numberOfLines={2}
          color={theme.colors.textMain}
          size={Pixelate.fontPixel(11)}
          moreStyle={styles.price}
        />
      </View>
    </View>
  );
}
