import React from 'react';
import {
  CommonText,
  CommonBox,
  CommonInput,
  ProductCard,
  BevarageCard,
  CommonImage,
  ButtonGradient,
} from '@components';
import { useAppStyles } from 'src/screens/app/home/Home_styles';
import { useAuthStyles } from 'src/screens/auth/Auth_Styles';
import { ArrowRight } from '@icons';
import { View, ScrollView, FlatList, Text } from 'react-native';
import { useTheme } from '@themes';
import { BannerCard } from './components/BannerCard';
import { TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { TextInput } from 'react-native-gesture-handler';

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

export const Home = () => {
  const [states, setStates] = React.useState({
    product: '',
    showModal: true,
  });

  const styles = useAppStyles();
  const authstyles = useAuthStyles();
  const { theme } = useTheme();

  return (
    // <CommonBox>
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.primary }}>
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
          <View style={styles.bell_right_icon}>
            <CommonImage
              sourceType="localSvg"
              svgSource="bell_white"
              width={24}
              height={24}
            />
          </View>
          <View style={styles.wallet_right_icon}>
            <CommonImage
              sourceType="localSvg"
              svgSource="wallet"
              width={24}
              height={24}
            />
          </View>
        </View>
      </LinearGradient>

      <View style={styles.search_bar}>
        <TouchableOpacity style={styles.searchContainer}>
          <TextInput
            placeholder="Search for Grocery..."
            value=""
            placeholderTextColor={theme.colors.subtext}
            style={styles.searchInput}
            editable={false}
          />
          <CommonImage
            sourceType="localSvg"
            svgSource="search_new"
            width={20}
            height={20}
            moreStyles={{
              position: 'relative',
              right: 65,
            }}
          />
        </TouchableOpacity>
      </View>

      <BannerCard
        url="https://picsum.photos/id/1/200/300"
        label="Shop Dairy Now!"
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

          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text>
              Order between
              <Text style={{ fontWeight: 'bold' }}> 1 PM – 9 PM today</Text>
            </Text>
            <Text>
              Receive it by
              <Text style={{ fontWeight: 'bold' }}> 6 AM – 9 AM tomorrow.</Text>
            </Text>
          </View>
        </View>
      </View>

      {/* upload container */}
      <View style={styles.upload_view}>
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          colors={[theme.colors.gradient11, theme.colors.gradient22]}
          style={styles.upload_container}>
          {/* Left Icon Box */}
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
              moreStyle={{ fontWeight: '600' }}
            />
          </View>

          {/* Right Button */}
          <ButtonGradient title="Upload" source={'upload_arrow'} />
        </LinearGradient>
      </View>

      {/* SHOP BY CATEGORY */}
      <View style={{ marginTop: 2 }}>
        <CommonText content="Shop by Category" moreStyle={styles.most_loved} />
        <FlatList
          data={categories}
          numColumns={4}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.flatlistStyle}
          renderItem={({ item }) => (
            <BevarageCard url={item.url} name={item.name} />
          )}
        />
      </View>

      <View style={styles.recommended}>
        <CommonText
          content="Recommended Product"
          moreStyle={styles.most_loved}
        />
        <ArrowRight height={20} width={20} />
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
          />
        )}
      />
    </ScrollView>
  );
};
