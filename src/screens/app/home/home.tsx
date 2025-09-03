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
import {
  ArrowRight,
  Notify_bell,
  Like,
  DeliveryIcon,
  Upload_file,
  Swiggy,
  ArrowLeft,
} from '@icons';
import {
  View,
  ScrollView,
  FlatList,
  StatusBar,
  Platform,
  Pressable,
  Text,
} from 'react-native';
import { useTheme } from '@themes';
import { BannerCard } from './components/BannerCard';
import Uploadfile from 'src/screens/app/home/components/DocumentPicker';
import { TouchableOpacity } from 'react-native';
import { CommonHeader } from 'src/common/components/common-header/Commonheader';
import LinearGradient from 'react-native-linear-gradient';
import { responsiveHeight, responsiveWidth } from '@utils';
import { TextInput } from 'react-native-gesture-handler';
// import LinearGradient from 'react-native-linear-gradient';
import Svg, {
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Text as SvgText,
  SvgXml,
} from 'react-native-svg';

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
  });

  const styles = useAppStyles();
  const authstyles = useAuthStyles();
  const { theme } = useTheme();

  return (
    // <CommonBox>
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.primary }}>
      {/* <CommonHeader
        // title="Deliver Now"
        // icon1={Notify_bell}
        showBackButton={false}
        moreStyle={{ marginRight: 10 }}
      /> */}
      <LinearGradient
        colors={[theme.colors.gradient1, theme.colors.gradient2]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{
          height: responsiveHeight(15),
          justifyContent: 'center',
          // alignItems: 'center',
        }}>
        <View
          style={{
            marginTop: responsiveHeight(2.7),
            marginHorizontal: responsiveWidth(5),
            height: responsiveHeight(5),
            paddingBottom: responsiveHeight(1.5),
            flexDirection: 'row',
            // justifyContent: 'space-between',
          }}>
          <View style={{ flexDirection: 'column' }}>
            <CommonText content="Deliver Now" moreStyle={styles.headerText} />
            <View style={{ flexDirection: 'row' }}>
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
          <View
            style={{
              height: 43,
              width: 43,
              borderColor: '#FFFFFF26',
              // borderColor: 'red',
              // opacity: '0.15',
              borderWidth: 1,
              borderRadius: 5,
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: responsiveWidth(15),
            }}>
            <CommonImage
              sourceType="localSvg"
              svgSource="bell_white"
              width={24}
              height={24}
            />
          </View>
          <View
            style={{
              height: 42,
              width: 42,
              borderColor: '#FFFFFF26',
              borderWidth: 1,
              // flex: 1,
              borderRadius: 5,
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: 9,
            }}>
            <CommonImage
              sourceType="localSvg"
              svgSource="wallet"
              width={24}
              height={24}
            />
          </View>
        </View>
      </LinearGradient>

      <View style={{ width: '100%', position: 'relative' }}>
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
            <CommonImage
              sourceType="localSvg"
              svgSource="swiggy"
              width={20}
              height={20}
            />
          </LinearGradient>

          <View style={{ flex: 1, marginLeft: 12 }}>
            {/* <Text content="Order between 1 PM – 9 PM today," size={13} /> */}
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

      {/* dxfcgvhbjnkml,erdcftvgybhunjimko, */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          colors={[theme.colors.gradient11, theme.colors.gradient22]}
          style={{
            marginHorizontal: 20,
            width: responsiveWidth(90.5),
            height: responsiveHeight(8.75),
            flexDirection: 'row',
            alignItems: 'center', // ✅ center vertically
            justifyContent: 'flex-start', // ✅ align items in row
            borderRadius: 12,
            marginVertical: responsiveHeight(1.5),
          }}>
          {/* Left Icon Box */}
          <View
            style={{
              height: responsiveHeight(6),
              width: responsiveHeight(6),
              borderRadius: 12,
              backgroundColor: theme.colors.primary,
              justifyContent: 'center',
              alignItems: 'center',
              marginLeft: 15,
            }}>
            <CommonImage
              sourceType="localSvg"
              svgSource="upload_file"
              width={33}
              height={33}
            />
          </View>

          {/* Middle Text */}
          <View style={{ flex: 1, marginLeft: 12 }}>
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

      {/* sdxfcgvhbjnklm;,dfcgvhbjnk */}
      <View style={{ marginTop: 2 }}>
        <CommonText content="Shop by Category" moreStyle={styles.most_loved} />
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
    // </CommonBox>
  );
};
