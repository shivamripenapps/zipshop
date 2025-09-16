import { CommonButton, CommonImage, CommonText } from '@components';
import { useTheme } from '@themes';
import { Pixelate, responsiveHeight, responsiveWidth } from '@utils';
import { GestureResponderEvent, Platform, Pressable, View } from 'react-native';
import { useCartSuggestStyles } from './style';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import Svg, {
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Text as SvgText,
} from 'react-native-svg';

type Props = {
  source: string;
  weight: string;
  price: string;
};

export const CartSuggest: React.FC<Props> = ({ source, weight, price }) => {
  const { theme } = useTheme();
  const styles = useCartSuggestStyles();

  function onPress(event: GestureResponderEvent): void {
    throw new Error('Function not implemented.');
  }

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
        {/* <CommonButton
          label={'Add'}
          textSize={20}
          textColor={theme.colors.primary}
          width={responsiveWidth(20)}
        /> */}
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          colors={[theme.colors.gradient1, theme.colors.gradient2]}
          style={{
            // width: responsiveWidth(27),
            width: responsiveWidth(Platform.OS === 'ios' ? 18 : 18),
            height: responsiveHeight(Platform.OS === 'ios' ? 3.8 : 3.8),
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 8,
            marginTop: 6,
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
