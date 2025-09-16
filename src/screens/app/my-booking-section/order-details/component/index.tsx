import React from 'react';
import { View } from 'react-native';
import { CommonImage, CommonText } from '@components';
import { useOrderProductStyles } from './style';

import { useTheme } from '@themes';

type Props = {
  title: string;
  image: string;
  weight: number;
};

export const OrderProduct = ({ title, image, weight }: Props) => {
  const styles = useOrderProductStyles();
  const { theme } = useTheme();
  return (
    <View style={styles.main}>
      <View style={styles.productImageContainer}>
        <CommonImage
          sourceType="url"
          source={image}
          width={35}
          height={45}
          resizeMode="cover"
        />
      </View>

      <View style={styles.textContainer}>
        <CommonText content={title} numberOfLines={2} size={14} />
        <CommonText
          content={`${weight} kg`}
          size={13}
          color={theme.colors.productDescription}
          moreStyle={styles.weight}
        />
      </View>
    </View>
  );
};
