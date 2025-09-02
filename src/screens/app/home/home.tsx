import React from 'react';
import {
  CommonText,
  CommonBox,
  CommonInput,
  ProductCard,
  BevarageCard,
  CommonImage,
} from '@components';
import { useAppStyles } from 'src/screens/app/home/Home_styles';
import { useAuthStyles } from 'src/screens/auth/Auth_Styles';
import {
  ArrowRight,
  Notify_bell,
  Like,
  DeliveryIcon,
  Upload_file,
} from '@icons';
import { View, ScrollView, FlatList, StatusBar, Platform } from 'react-native';
import { useTheme } from '@themes';
import { BannerCard } from './components/BannerCard';
import Uploadfile from 'src/screens/app/home/components/DocumentPicker';
import { TouchableOpacity } from 'react-native';
import { CommonHeader } from 'src/common/components/common-header/Commonheader';
import LinearGradient from 'react-native-linear-gradient';
import Svg, {
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Text as SvgText,
} from 'react-native-svg';
import { responsiveHeight, responsiveWidth } from '@utils';

import { LocationPermissionModal } from '@components';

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
    <CommonBox>
      <LocationPermissionModal
        visible={states.showModal}
        onGranted={coords => console.log('Location:', coords)}
        onDismiss={() => setStates(prev => ({ ...prev, showModal: false }))}
      />
      <ScrollView style={{ flex: 1 }}>
        <CommonHeader
          title="Deliver Now"
          icon1={Notify_bell}
          showBackButton={false}
          moreStyle={{ marginRight: 10 }}
        />

        <CommonInput
          placeholder="Search for Grocery..."
          value={states.product}
          onChangeText={(val: string) =>
            setStates(prev => ({ ...prev, product: val }))
          }
          placeholderTextColor={theme.colors.subtext}
          rightIcon="search_new"
          rightIconHeight={5}
          rightIconWidth={5}
          moreContainerStyle={styles.search}
        />

        <BannerCard
          url="https://picsum.photos/id/1/200/300"
          label="Shop Dairy Now!"
        />
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginHorizontal: 20,
          }}>
          <View style={styles.order_card}>
            <LinearGradient
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              colors={[theme.colors.gradient11, theme.colors.gradient22]}
              style={{
                height: responsiveHeight(6),
                width: responsiveHeight(6),
                borderRadius: 12,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              {/* Replace with your scooter/delivery icon */}
              <CommonImage sourceType="localSvg " svgSource="delivery_icon" />
            </LinearGradient>

            <View style={{ flex: 1, marginLeft: 12 }}>
              <CommonText
                content="Order between 1 PM – 9 PM today,"
                size={13}
              />
              <CommonText
                content=" Receive it by 6 AM – 9 AM tomorrow."
                size={13}
              />
            </View>
          </View>
        </View>
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          colors={[theme.colors.gradient11, theme.colors.gradient22]}
          style={{
            marginHorizontal: 20,
            width: responsiveWidth(90.5),
            height: responsiveHeight(8.75),
            justifyContent: 'center',
            borderRadius: 12,
            marginTop: 6,
            marginBottom: 6,
          }}>
          <View
            style={{
              height: responsiveHeight(6),
              width: responsiveHeight(6),
              borderRadius: 12,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: theme.colors.primary,
              marginLeft: responsiveWidth(4.3),
            }}>
            <Upload_file />
          </View>
        </LinearGradient>

        <View style={{ marginTop: 2 }}>
          <CommonText
            content="Shop by Category"
            moreStyle={styles.most_loved}
          />
          <FlatList
            data={categories}
            numColumns={4}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={{
              paddingHorizontal: 15,
              paddingVertical: 3,
            }}
            renderItem={({ item }) => (
              <BevarageCard url={item.url} name={item.name} />
            )}
          />
        </View>

        <View style={{ marginTop: 2 }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginRight: 25,
            }}>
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
            contentContainerStyle={{ paddingHorizontal: 15 }}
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
        </View>
      </ScrollView>
    </CommonBox>
  );
};
