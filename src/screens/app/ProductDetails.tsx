import { CommonBox, CommonButton, CommonImage, CommonText } from '@components';
import { ArrowLeft, ArrowRight, HeartCart, ShareIcon } from '@icons';
import {
  Text,
  View,
  Platform,
  StatusBar,
  Pressable,
  SafeAreaView,
} from 'react-native';
import { useAppStyles } from './Styles';
import {
  Pixelate,
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from '@utils';
import { useTheme } from '@themes';
import { useState } from 'react';
import { ProductCard } from './components/ProductCard';
import { FlatList } from 'react-native-gesture-handler';
import { useNavs } from '@hooks';

export const ProdductDetails = () => {
  const styles = useAppStyles();

  const { theme } = useTheme();

  const [states, setStates] = useState({
    expanded: false,
    quantity: 0,
  });

  const description =
    'India Gate Gold Standard Classic Basmati Rice is a premium quality rice known for its exceptional aroma, long grains, and rich flavor. Carefully aged and processed to perfection, this basmati rice elevates every meal, making it ideal for special occasions and everyday dining alike. \nIndia Gate Gold Standard Classic Basmati Rice is a premium quality rice known for its exceptional aroma, long grains, and rich flavor. Carefully aged and processed to perfection, this basmati rice elevates every meal, making it ideal for special occasions and everyday dining alike.';

  return (
    <>
      <CommonBox moreStyles={styles.main}>
        <View style={styles.headerContainer}>
          <View
            style={[
              styles.header,
              {
                marginTop:
                  Platform.OS === 'android'
                    ? Number(StatusBar.currentHeight) + 40
                    : 80,
              },
            ]}>
            <ArrowLeft width={20} height={20} />
            <CommonText
              content={'Product Details'}
              lineHeight={20}
              size={20}
              fontType="InterExtraBold"
              moreStyle={{ fontWeight: 'bold' }}
            />
            <ShareIcon width={20} height={20} />
          </View>
          <CommonImage
            sourceType="localNonSvg"
            source={require('../../assets/images/product_pic.png')}
            width={responsiveWidth(50)}
            height={responsiveWidth(50)}
            moreStyles={styles.productImage}
          />
        </View>
        <View style={styles.productDetailsContainer}>
          <View style={styles.productWeightContainer}>
            <CommonText
              content={'10 Kg'}
              size={12}
              color={theme.colors.black}
              moreStyle={styles.productWeight}
            />
          </View>
          <CommonText
            content={'India gate gold standard \nclassic basmati rice'}
            size={24}
            fontType="InterExtraBold"
            moreStyle={styles.productName}
          />
          <View style={styles.pcPriceSection}>
            <CommonText
              content={`₹832`}
              size={16}
              color={theme.colors.black}
              moreStyle={styles.pcPrice}
            />
            <CommonText
              content={`MRP `}
              size={14}
              color={theme.colors.subheading}
            />
            <CommonText
              content={`₹982`}
              size={14}
              color={theme.colors.subheading}
              moreStyle={styles.pcStrikePrice}
            />
          </View>

          <View style={styles.boderline} />
          <CommonText
            content={'Product Description'}
            size={18}
            moreStyle={{
              marginTop: responsiveWidth(1.5),
              fontWeight: 'bold',
            }}
          />

          <CommonText
            content={
              states.expanded
                ? description
                : description.substring(0, 160) + '...'
            }
            size={16}
            fontType="InterBold"
            moreStyle={styles.productDescription}
          />

          <Pressable
            onPress={() =>
              setStates(prev => ({
                ...prev,
                expanded: !prev.expanded,
              }))
            }>
            <Text style={styles.readMore}>
              {states.expanded ? 'Read Less' : 'Read More'}
            </Text>
          </Pressable>
          <View style={styles.boderline} />
        </View>
        <View style={styles.similarProductsHeading}>
          <CommonText
            content="Similar Products"
            size={18}
            fontType="InterExtraBold"
          />
          <ArrowRight width={28} height={28} />
        </View>
        <FlatList
          data={[1, 2, 3, 4, 5]}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <ProductCard
              url={
                'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR72MtO7Z4CshhIlwXzqRgHqMiWRtCSYTY9bg&s'
              }
              label={
                'Dawat Rozana\nSuper Basmati asdf asdfas dfasd fsad fasdf dsafsd '
              }
              price={380}
              originalPrice={420}
              weight={'10 Kg'}
            />
          )}
        />
      </CommonBox>

      <View style={styles.bottomContainer}>
        <View style={styles.bottomButtonsContainer}>
          <HeartCart width={51} height={51} />

          {states.quantity === 0 ? (
            <CommonButton
              label={'Add To Cart'}
              width={responsiveWidth(75)}
              height={responsiveHeight(6)}
              textColor={theme.colors.primary}
              textSize={responsiveFontSize(2.1)}
              onPress={() =>
                setStates(prev => ({
                  ...prev,
                  quantity: 1,
                }))
              }
              moreButtonStyle={{ marginLeft: responsiveWidth(2) }}
            />
          ) : (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Pressable style={styles.viewCartBtn}>
                <Text style={styles.viewCartText}>View Cart</Text>
              </Pressable>

              <View style={styles.qtyContainer}>
                <Pressable
                  onPress={() =>
                    setStates(prev => ({
                      ...prev,
                      quantity: Math.max(0, prev.quantity - 1),
                    }))
                  }>
                  <Text style={styles.qtyControl}>—</Text>
                </Pressable>

                <Text style={styles.qtyText}>{states.quantity}</Text>
                <Pressable
                  onPress={() =>
                    setStates(prev => ({
                      ...prev,
                      quantity: prev.quantity + 1,
                    }))
                  }>
                  <Text style={styles.qtyControl}>+</Text>
                </Pressable>
              </View>
            </View>
          )}
        </View>
      </View>
    </>
  );
};
