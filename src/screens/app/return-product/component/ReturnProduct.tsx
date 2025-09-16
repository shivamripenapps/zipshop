import React from 'react';
import { View } from 'react-native';
import { CommonImage, CommonText } from '@components';
import { useReturnProductStyles } from '../styles_return';

import { useTheme } from '@themes';

type Props = {
  name: string;
  image: string;
  price: number;
  quantity: number;
};

export const ReturnProduct = ({ name, image, price, quantity }: Props) => {
  const styles = useReturnProductStyles();
  const { theme } = useTheme();
  return (
    <View style={styles.ReturnProduct_box}>
      <View style={styles.image_background}>
        <CommonImage
          source={image}
          sourceType={'url'}
          width={'55'}
          height={'55'}
          resizeMode="cover"
        />
      </View>
      <View style={styles.Text_view}>
        <CommonText
          content={name.substring(0, 24) + '...'}
          moreStyle={{ marginBottom: 5 }}
          size={16}
        />
        <CommonText
          content={`${quantity} kg`}
          color={theme.colors.subtext}
          moreStyle={{ marginBottom: 5 }}
        />
        <CommonText content={`₹${price}`} size={17} />
      </View>
    </View>
  );
};
