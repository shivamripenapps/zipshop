import React from 'react';
import { View, Pressable } from 'react-native';
import { CommonImage, CommonText } from '@components';
import { useProductStyles } from './ProductStyle';
import { useTheme } from '@themes';
import LinearGradient from 'react-native-linear-gradient';
import Svg, {
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Text as SvgText,
} from 'react-native-svg';
import { responsiveHeight, responsiveWidth } from '@utils';
type Props = {
  url: string;
  label: string;
  price?: number;
  originalPrice?: number;
  weight?: string;
};

export const ProductCard: React.FC<Props> = ({
  url = '',
  label = '',
  price = 0,
  originalPrice = 0,
  weight = '',
}) => {
  const styles = useProductStyles();
  const { theme } = useTheme();

  const formatLabel = (text: string) => {
    const words = text.split(' ');
    if (words.length <= 1) return text;
    return words[0] + ' ' + words[1] + '\n' + words.slice(2).join(' ');
  };

  return (
    <View style={styles.pcContainer}>
      {/* ✅ Product Image */}
      <CommonImage
        sourceType="url"
        source={url}
        width={'100%'}
        height={'45%'}
        resizeMode="contain"
        moreStyles={{ backgroundColor: theme.colors.transparent0 }}
      />

      {/* ✅ Product Details */}
      <View style={styles.pcNameContainer}>
        <CommonText
          content={formatLabel(label)}
          color={theme.colors.black}
          size={13}
          moreStyle={styles.pcName}
          numberOfLines={2}
          ellipsizeMode="tail"
        />

        <CommonText
          content={weight}
          size={12}
          color={theme.colors.subtext}
          moreStyle={styles.pcWeight}
        />

        {/* ✅ Price + Strike Price */}
        <View style={styles.pcPriceSection}>
          <CommonText
            content={`₹${price}`}
            size={16}
            color={theme.colors.black}
            moreStyle={styles.pcPrice}
            numberOfLines={1}
          />
          <CommonText
            content={`₹${originalPrice}`}
            size={14}
            color={theme.colors.subtext}
            moreStyle={styles.pcStrikePrice}
            numberOfLines={1}
          />
        </View>

        {/* ✅ Add Button */}
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          colors={[theme.colors.gradient1, theme.colors.gradient2]}
          style={{
            // width: 110,
            // height: 35,
            width: responsiveWidth(27),
            height: responsiveHeight(4),
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 20,
            marginTop: 6,
          }}>
          <Pressable style={styles.pcAddButton}>
            <Svg
              height={responsiveHeight(2)}
              width="100%"
              // style={styles.gradientheading}
            >
              <Defs>
                <SvgLinearGradient id="grad" x1="0" y1="0" x2="100%" y2="0">
                  <Stop
                    offset="0"
                    stopColor={theme.colors.gradient1}
                    stopOpacity="1"
                  />
                  <Stop
                    offset="1"
                    stopColor={theme.colors.gradient2}
                    stopOpacity="1"
                  />
                </SvgLinearGradient>
              </Defs>
              <SvgText
                fill="url(#grad)"
                fontSize={15}
                // fontWeight="bold"
                x="50%"
                y="50%"
                textAnchor="middle"
                alignmentBaseline="middle">
                ADD
              </SvgText>
            </Svg>
          </Pressable>
        </LinearGradient>
      </View>
    </View>
  );
};
