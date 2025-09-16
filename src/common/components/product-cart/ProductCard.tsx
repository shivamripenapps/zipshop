import { View, Pressable, Platform } from 'react-native';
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
import { responsiveFontSize, responsiveHeight, responsiveWidth } from '@utils';
type Props = {
  url: string;
  label?: string;
  price?: number;
  originalPrice?: number;
  weight?: string;
  onPress?: () => void;
};

export const ProductCard: React.FC<Props> = ({
  url = '',
  label = '',
  price = 0,
  originalPrice = 0,
  weight = '',
  onPress,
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
        height={'35%'}
        resizeMode="contain"
        moreStyles={{ backgroundColor: theme.colors.transparent0 }}
      />

      {/* ✅ Product Details */}
      <View style={styles.pcNameContainer}>
        <CommonText
          content={formatLabel(label)}
          color={theme.colors.black}
          size={responsiveFontSize(1)}
          moreStyle={styles.pcName}
          numberOfLines={2}
          ellipsizeMode="tail"
        />

        <CommonText
          content={weight}
          size={responsiveFontSize(1.5)}
          color={theme.colors.subtext}
          moreStyle={styles.pcWeight}
        />

        {/* ✅ Price + Strike Price */}
        <View style={styles.pcPriceSection}>
          <CommonText
            content={`₹${price}`}
            size={responsiveFontSize(1.8)}
            color={theme.colors.black}
            moreStyle={styles.pcPrice}
            numberOfLines={1}
          />
          <CommonText
            content={`₹${originalPrice}`}
            size={responsiveFontSize(1.4)}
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
            // width: responsiveWidth(27),
            width: responsiveWidth(Platform.OS === 'ios' ? 27 : 26.5),
            height: responsiveHeight(Platform.OS === 'ios' ? 3.8 : 3.5),
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 20,
            marginTop: responsiveHeight(0.4),
          }}>
          <Pressable onPress={onPress} style={styles.pcAddButton}>
            <Svg height={responsiveHeight(2)} width="100%">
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
                fontSize={Platform.OS === 'ios' ? 16 : 15}
                y={Platform.OS === 'ios' ? '50%' : '50%'}
                x={Platform.OS === 'ios' ? '50%' : '50%'}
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
