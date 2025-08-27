import React from 'react';
import {
  CommonText,
  CommonBox,
  CommonInput,
  ProductCard,
  BevarageCard,
} from '@components';
import { useAppStyles } from 'src/screens/app/home/Home_styles';
import { useAuthStyles } from 'src/screens/auth/Auth_Styles';
import { Notify_bell } from '@icons';
import { View, ScrollView, FlatList, StatusBar, Platform } from 'react-native';
import { useTheme } from '@themes';
import { BannerCard } from './components/BannerCard';
// import { BevarageCard } from 'src/common/components/bevarage-box/BevarageCard';
// import { BeverageCard } from './components/BevarageCard';
// import { ProductCard } from './components/ProductCard';
// import { BeverageCard } from './components/BevarageCard';
// import { SnackProductCard } from './components/SnackProductCard';

const product_card = [
  {
    url: 'https://picsum.photos/id/1/200/300',
    label: 'abc',
    price: 100,
    originalPrice: 200,
    weight: '1 Kg',
    discountedPrice: '20% Off',
  },
  {
    url: 'https://picsum.photos/id/1/200/300',
    label: 'abc',
    price: 100,
    originalPrice: 200,
    weight: '1 Kg',
    discountedPrice: '20% Off',
  },
  {
    url: 'https://picsum.photos/id/1/200/300',
    label: 'abc',
    price: 100,
    originalPrice: 200,
    weight: '1 Kg',
    discountedPrice: '20% Off',
  },
  {
    url: 'https://picsum.photos/id/1/200/300',
    label: 'abc',
    price: 100,
    originalPrice: 200,
    weight: '1 Kg',
    discountedPrice: '20% Off',
  },
  {
    url: 'https://picsum.photos/id/1/200/300',
    label: 'abc',
    price: 100,
    originalPrice: 200,
    weight: '1 Kg',
    discountedPrice: '20% Off',
  },
];

const snack_card = [
  {
    url: 'https://picsum.photos/id/1/200/300',
    label: 'abc',
    price: 100,
    weight: '1 Kg',
  },
  {
    url: 'https://picsum.photos/id/1/200/300',
    label: 'abc',
    price: 100,
    weight: '1 Kg',
  },
  {
    url: 'https://picsum.photos/id/1/200/300',
    label: 'abc',
    price: 100,
    weight: '1 Kg',
  },
  {
    url: 'https://picsum.photos/id/1/200/300',
    label: 'abc',
    price: 100,
    weight: '1 Kg',
  },
  {
    url: 'https://picsum.photos/id/1/200/300',
    label: 'abc',
    price: 100,
    weight: '1 Kg',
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
    <CommonBox>
      <View
        style={{
          marginTop:
            Platform.OS === 'android'
              ? Number(StatusBar.currentHeight) + 10
              : 60,
          marginHorizontal: 25,
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <CommonText
            content="ZIPSHOP"
            size={24}
            moreStyle={authstyles.zip_heading}
          />
          <Notify_bell height={20} width={20} />
        </View>
        <CommonInput
          placeholder="Search for Product..."
          value={states.product}
          onChangeText={(val: string) =>
            setStates(prev => ({ ...prev, product: val }))
          }
          placeholderTextColor={theme.colors.subtext}
          rightIcon="search"
          rightIconHeight={4}
          rightIconWidth={4}
          moreContainerStyle={styles.search}
        />
      </View>
      <ScrollView>
        <FlatList
          data={[1, 2, 3, 4, 5]}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 15 }}
          style={{ marginTop: 20 }}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => (
            <BannerCard
              key={index}
              url="https://picsum.photos/id/1/200/300"
              label="Shop Dairy Now!"
              text="Fresh Dairy at 25% Off!"
              subtext="Milk, Butter, Cheese & More - "
              subtext2="Limited Time Offer"
            />
          )}
        />

        <View style={{ marginTop: 20 }}>
          <CommonText
            content="Most Loved By Shoppers"
            moreStyle={styles.most_loved}
          />
          <FlatList
            // data={[1, 2, 3, 4, 5]}
            data={product_card.slice(0, 5)}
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
                weight={item.weight}
                discountedPrice={item.discountedPrice}
                type="default"
              />
            )}
          />
        </View>

        <View style={{ marginTop: 20 }}>
          <CommonText
            content="Snack Attack! Anytime Munchies"
            moreStyle={styles.most_loved}
          />

          <FlatList
            // data={[1, 2, 3, 4, 5]}
            data={snack_card}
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
                weight={item.weight}
                type="snack"
              />
            )}
          />
        </View>

        <View style={{ marginTop: 20 }}>
          <CommonText content="BEVERAGES" moreStyle={styles.most_loved} />
          <FlatList
            showsHorizontalScrollIndicator={false}
            horizontal={true}
            contentContainerStyle={{ paddingHorizontal: 15 }}
            data={[1, 2, 3, 4, 5]}
            renderItem={({ item, index }) => {
              return (
                <BevarageCard
                  key={index?.toString()}
                  url="https://picsum.photos/id/1/200/300"
                  name="Beverages"
                />
              );
            }}
          />

          <FlatList
            showsHorizontalScrollIndicator={false}
            horizontal={true}
            contentContainerStyle={{ paddingHorizontal: 15 }}
            data={[1, 2, 3, 4, 5]}
            renderItem={({ item, index }) => {
              return (
                <BevarageCard
                  key={index?.toString()}
                  url="https://picsum.photos/id/1/200/300"
                  name="Beverages"
                />
              );
            }}
          />
        </View>
      </ScrollView>
    </CommonBox>
  );
};
