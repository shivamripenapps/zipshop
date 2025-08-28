import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { CommonImage, CommonText } from '@components';
import { ProductDetailsStyles } from '../product-details/style';
import { useTheme } from '@themes';
import { responsiveHeight } from '@utils';
import { Like, Additem, Wishlist } from '@icons';
import LinearGradient from 'react-native-linear-gradient';

type Props = {
  url: string;
  label: string;
  price?: number;
  originalPrice?: number;
  weight?: string;
  discountedPrice?: string;
};

export const ProductCard: React.FC<Props> = ({
  url = '',
  label = '',
  price = 0,
  originalPrice = 0,
  weight = '1 Kg',
}) => {
  const styles = ProductDetailsStyles();
  const { theme } = useTheme();

  return (
    <View style={styles.pcContainer}>
      <View style={styles.pcImageContainer}>
        <CommonImage
          sourceType="url"
          source={url}
          width={'100%'}
          height={'100%'}
          resizeMode="cover"
        />

        <TouchableOpacity
          style={styles.pcImageOverlay}
          onPress={() => console.log('Heart tapped')}>
          <Wishlist width={25} height={25} />
        </TouchableOpacity>
      </View>

      {/* text container */}

      <View style={styles.pcWeightContainer}>
        <CommonText
          content={weight}
          size={12}
          color="black"
          moreStyle={styles.productWeight}
        />
      </View>

      <CommonText
        content={label}
        color={theme.colors.black}
        size={14}
        moreStyle={styles.pcName}
        numberOfLines={2}
        ellipsizeMode="tail"
      />

      <View style={styles.pcPriceSection}>
        <CommonText
          content={`₹${price}`}
          size={16}
          color={theme.colors.black}
          moreStyle={styles.pcPrice}
        />
        <CommonText
          content={`₹${originalPrice}`}
          size={14}
          color={theme.colors.subheading}
          moreStyle={styles.pcStrikePrice}
        />
      </View>

      <TouchableOpacity onPress={() => console.log('add to cart')}>
        <LinearGradient
          colors={[theme.colors.gradient1, theme.colors.gradient2]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.pcImageadditem}>
          <Additem width={16} height={16} />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};
