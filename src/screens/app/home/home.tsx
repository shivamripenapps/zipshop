import React, { useState } from 'react';
import {
  CommonText,
  CommonInput,
  ProductCard,
  BevarageCard,
  CommonImage,
  ButtonGradient,
  LocationPermissionModal,
} from '@components';
import { useAppStyles } from 'src/screens/app/home/Home_styles';
import { useAuthStyles } from 'src/screens/auth/Auth_Styles';
import { View, ScrollView, FlatList, Text, Pressable } from 'react-native';
import { useTheme } from '@themes';
import { BannerCard } from './components/BannerCard';
import { TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavs } from '@hooks';
import { ProductBottomModal } from '../categories/components/product-bottom-modal';
import { responsiveWidth, SCREEN_WIDTH } from '@utils';
import { useRoute, RouteProp } from '@react-navigation/native';

const Banner_product = [
  { url: 'https://picsum.photos/id/1/200/300', name: 'ABC' },
  { url: 'https://picsum.photos/id/1/200/300', name: 'ABC' },
  { url: 'https://picsum.photos/id/1/200/300', name: 'ABC' },
];

const product_card = [
  {
    url: 'https://picsum.photos/id/1/200/300',
    label: 'India Gate Rozzana Lite',
    price: 100,
    originalPrice: 200,
    weight: '1 Kg',
  },
  {
    url: 'https://picsum.photos/id/1/200/300',
    label: 'India Gate Rozzana Lite',
    price: 100,
    originalPrice: 200,
    weight: '1 Kg',
  },
  {
    url: 'https://picsum.photos/id/1/200/300',
    label: 'India Gate Rozzana Lite',
    price: 100,
    originalPrice: 200,
    weight: '1 Kg',
  },
  {
    url: 'https://picsum.photos/id/1/200/300',
    label: 'India Gate Rozzana Lite',
    price: 100,
    originalPrice: 200,
    weight: '1 Kg',
  },
  {
    url: 'https://picsum.photos/id/1/200/300',
    label: 'India Gate Rozzana Lite',
    price: 100,
    originalPrice: 200,
    weight: '1 Kg',
  },
];

const categories = [
  {
    id: '1',
    name: 'Atta & Rice',
    url: 'https://picsum.photos/id/1/200/300',
  },
  {
    id: '2',
    name: 'Dals & Pulses',
    url: 'https://picsum.photos/id/1/200/300',
  },
  {
    id: '3',
    name: 'Ghee & Oils',
    url: 'https://picsum.photos/id/1/200/300',
  },
  {
    id: '4',
    name: 'Salt & Suger',
    url: 'https://picsum.photos/id/1/200/300',
  },
  {
    id: '5',
    name: 'Masala & Spices',
    url: 'https://picsum.photos/id/1/200/300',
  },
  {
    id: '6',
    name: 'Dry Fruits & Seeds',
    url: 'https://picsum.photos/id/1/200/300',
  },
  {
    id: '7',
    name: 'Chips & Namkeen',
    url: 'https://picsum.photos/id/1/200/300',
  },
  {
    id: '8',
    name: 'Suji, Poha & More',
    url: 'https://picsum.photos/id/1/200/300',
  },
  {
    id: '9',
    name: 'Biscuits & Cookies',
    url: 'https://picsum.photos/id/1/200/300',
  },
  {
    id: '10',
    name: 'Juices & Drinks',
    url: 'https://picsum.photos/id/1/200/300',
  },
  {
    id: '11',
    name: 'Pickles & Spreads',
    url: 'https://picsum.photos/id/1/200/300',
  },
  {
    id: '12',
    name: 'Noodles & Pasta',
    url: 'https://picsum.photos/id/1/200/300',
  },
  {
    id: '13',
    name: 'Chocolate & Cakes',
    url: 'https://picsum.photos/id/1/200/300',
  },
  {
    id: '14',
    name: 'Tea & Coffee',
    url: 'https://picsum.photos/id/1/200/300',
  },
];

type HomeRouteParams = {
  Home: {
    uploadSuccess?: boolean;
  };
};
export const Home = () => {
  const route = useRoute<RouteProp<HomeRouteParams, 'Home'>>();

  const initialuploadSuccess = route.params?.uploadSuccess ?? false;
  const [states, setStates] = React.useState({
    product: '',
    showModal: false,
    showProductModal: false,
    uploadSuccess: initialuploadSuccess,
  });

  const styles = useAppStyles();
  const { theme } = useTheme();
  // const [uploadSuccess, setUploadSuccess] = useState(false);

  return (
    <ScrollView style={styles.scroll}>
      <ProductBottomModal
        visible={states.showProductModal}
        onClose={() => setStates({ ...states, showProductModal: false })}
      />

      <LocationPermissionModal
        visible={states.showModal}
        onDismiss={() => setStates(prev => ({ ...prev, showModal: false }))}
      />

      <LinearGradient
        colors={[theme.colors.gradient1, theme.colors.gradient2]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.header_gradient}>
        <View style={styles.header_content}>
          <View style={styles.delivernow}>
            <CommonText content="Deliver Now" moreStyle={styles.headerText} />
            <View style={styles.address_icon}>
              <CommonText
                content="6391 Elgin St. Celina, New Delhi"
                moreStyle={styles.headerAddress}
              />
              <CommonImage
                sourceType="localSvg"
                svgSource="arrow_down"
                width={20}
                height={20}
              />
            </View>
          </View>
          <Pressable
            style={styles.bell_right_icon}
            onPress={() => {
              useNavs.navigate('Notification');
            }}>
            <CommonImage
              sourceType="localSvg"
              svgSource="bell_white"
              width={24}
              height={24}
            />
          </Pressable>

          <Pressable
            style={styles.wallet_right_icon}
            onPress={() => {
              useNavs.navigate('MyWallet');
            }}>
            <CommonImage
              sourceType="localSvg"
              svgSource="wallet"
              width={24}
              height={24}
            />
          </Pressable>
        </View>
      </LinearGradient>
      <TouchableOpacity
        style={styles.searchContainer}
        onPress={() => useNavs.navigate('SearchScreen')}>
        <CommonInput
          placeholder="Search for Grocery..."
          value=""
          placeholderTextColor={theme.colors.subtext}
          moreContainerStyle={styles.searchInput}
          editable={false}
        />

        <CommonImage
          sourceType="localSvg"
          svgSource="search_new"
          width={20}
          height={20}
          moreStyles={styles.search_icon}
        />
      </TouchableOpacity>
      <FlatList
        data={Banner_product}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.flatlistStyle}
        renderItem={({ item }) => (
          <BannerCard url={item.url} label={item.name} />
        )}
      />

      <View style={styles.order_now}>
        <View style={styles.order_card}>
          <LinearGradient
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            colors={[theme.colors.gradient11, theme.colors.gradient22]}
            style={styles.swiggyBox}>
            <CommonImage
              sourceType="localSvg"
              svgSource="swiggy"
              width={20}
              height={20}
            />
          </LinearGradient>

          <View style={styles.order_between}>
            <Text>
              Order between
              <Text style={styles.schedule}> 1 PM – 9 PM today</Text>
            </Text>
            <Text>
              Receive it by
              <Text style={styles.schedule}> 6 AM – 9 AM tomorrow.</Text>
            </Text>
          </View>
        </View>
      </View>

      {/* upload container */}
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        colors={[theme.colors.gradient1, theme.colors.gradient2]}
        style={styles.gradient_border}>
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          colors={[theme.colors.gradient11, theme.colors.gradient22]}
          style={styles.upload_container}>
          <View style={styles.view_main}>
            <View style={styles.upload_view}>
              <View style={styles.uploadbox}>
                <CommonImage
                  sourceType="localSvg"
                  svgSource="upload_file"
                  width={33}
                  height={33}
                />
              </View>
              {/* Middle Text */}
              <View style={styles.uploadText}>
                <CommonText
                  content={'Upload Your\nOrder List Now'}
                  size={15}
                  moreStyle={styles.uploadlist}
                />
              </View>

              {/* Right Button */}
              <ButtonGradient
                title="Upload"
                source={'upload_arrow'}
                onPress={() => {
                  useNavs.navigate('UploadList');
                }}
              />
            </View>
            {states.uploadSuccess && (
              <>
                <View style={styles.separator} />
                <View style={styles.icon_text}>
                  <View style={styles.upload_success}>
                    <View style={styles.tick_back}>
                      <CommonImage
                        sourceType="localSvg"
                        svgSource="tick"
                        width={18}
                        height={18}
                        color={theme.colors.primary}
                      />
                    </View>
                    <View style={styles.text_view}>
                      <CommonText
                        content="One order has been successfully uploaded."
                        moreStyle={styles.upload_text}
                      />
                    </View>
                  </View>
                </View>
              </>
            )}
          </View>
        </LinearGradient>
      </LinearGradient>

      {/* SHOP BY CATEGORY */}
      <View>
        <CommonText
          content="Shop by Category"
          moreStyle={styles.most_loved}
          size={16}
        />
        <FlatList
          data={categories}
          numColumns={4}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.flatlistStyle}
          renderItem={({ item }) => (
            <BevarageCard
              url={item.url}
              name={item.name}
              onPress={() => useNavs.navigate('Categories')}
            />
          )}
        />
      </View>

      <View style={styles.recommended}>
        <CommonText
          content="Recommended Product"
          moreStyle={styles.most_loved}
          size={16}
        />
        <CommonImage
          sourceType="localSvg"
          svgSource="arrow_rec"
          height={20}
          width={20}
        />
      </View>
      <FlatList
        data={product_card}
        horizontal
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.flatlist_recommended}
        renderItem={({ item, index }) => (
          <ProductCard
            key={index.toString()}
            url={item.url}
            label={item.label}
            price={item.price}
            originalPrice={item.originalPrice}
            weight={item.weight}
            onPress={() => {
              setStates({ ...states, showProductModal: true });
              console.log('pressed');
            }}
          />
        )}
      />
    </ScrollView>
  );
};
