import { CommonButton, CommonImage, CommonText } from '@components';
import { useTheme } from '@themes';
import { Pixelate, responsiveHeight, responsiveWidth } from '@utils';
import { View } from 'react-native';
import { useCartSuggestStyles } from './style';

type Props = {
  source: string;
  weight: string;
  price: string;
};

export const CartSuggest: React.FC<Props> = ({ source, weight, price }) => {
  const { theme } = useTheme();
  const styles = useCartSuggestStyles();

  return (
    <View style={styles.container}>
      <View style={styles.leftConiner}>
        <View style={styles.imageBox}>
          <CommonImage
            sourceType="url"
            source={source}
            width={40}
            height={50}
            resizeMode="cover"
          />
        </View>

        <CommonText
          content={weight}
          size={Pixelate.fontPixel(15)}
          color={theme.colors.subtext}
          moreStyle={styles.weightText}
        />
      </View>
      <View style={styles.rightContainer}>
        <CommonText
          content={price}
          size={Pixelate.fontPixel(15)}
          moreStyle={styles.priceText}
        />
        <CommonButton
          label={'Add'}
          textSize={20}
          textColor={theme.colors.primary}
          width={responsiveWidth(20)}
        />
      </View>
    </View>
  );
};
