import React from 'react';
import { TouchableOpacity, View, Pressable } from 'react-native';
import { CommonImage, CommonText } from '@components';
import { useProductStyles } from './ProductStyle';
import { useTheme } from '@themes';
import LinearGradient from 'react-native-linear-gradient';

type Props = {
  url: string;
  label: string;
  price?: number;
  originalPrice?: number;
  weight?: string;
  discountedPrice?: string;
  type?: 'default' | 'snack'; 
};

export const ProductCard: React.FC<Props> = ({
  url = '',
  label = '',
  price = 0,
  originalPrice = 0,
  weight = '',
  discountedPrice = '',
  type = 'default',
}) => {
  const styles = useProductStyles();
  const { theme } = useTheme();
  const [like, setLike] = React.useState(false);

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

        {/* Heart icon */}
        <TouchableOpacity
          style={styles.pcImageOverlay}
          onPress={() => setLike(!like)}>
          <CommonImage
            sourceType="localSvg"
            svgSource={like ? 'heart_focused' : 'heart'}
            width={18}
            height={18}
            color={theme.colors.primary}
          />
        </TouchableOpacity>

        {/* Show discount badge only for default variant */}
        {type === 'default' && discountedPrice ? (
          <View style={styles.pcDiscountBadge}>
            <CommonText
              content={discountedPrice}
              size={10}
              color={theme.colors.primary}
            />
          </View>
        ) : null}
      </View>

      {/* Weight */}
      {weight ? (
        <View style={styles.pcWeightContainer}>
          <CommonText
            content={weight}
            size={12}
            color="black"
            moreStyle={styles.pcWeight}
          />
        </View>
      ) : null}

      {/* Product name */}
      <CommonText
        content={label}
        color={theme.colors.black}
        size={14}
        moreStyle={styles.pcName}
      />

      {/* Price Section */}
      <View style={styles.pcPriceSection}>
        <CommonText
          content={`₹${price}`}
          size={16}
          color={theme.colors.black}
          moreStyle={styles.pcPrice}
        />

        {/* Only show strike price if default card */}
        {type === 'default' && originalPrice ? (
          <CommonText
            content={`₹${originalPrice}`}
            size={14}
            color={theme.colors.subtext}
            moreStyle={styles.pcStrikePrice}
          />
        ) : null}
      </View>

      {/* Add to cart button */}
      <TouchableOpacity onPress={() => console.log('add to cart')}>
        <LinearGradient
          colors={[theme.colors.gradient1, theme.colors.gradient2]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.pcImageadditem}>
          <CommonImage
            sourceType="localSvg"
            svgSource={'additem'}
            width={18}
            height={18}
            color={like ? theme.colors.primary : theme.colors.delete_acc}
          />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};
