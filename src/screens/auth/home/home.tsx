import React from 'react';
import { CommonText, CommonBox, CommonInput, CommonImage } from '@components';
import { useAuthStyles } from '../Styles';
import { Notify_bell } from '@icons';
import {
  View,
  ScrollView,
  FlatList,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import { useTheme } from '@themes';
import { BannerCard } from './components/BannerCard';
import { ProductCard } from './components/ProductCard';
import { BeverageCard } from './components/BevarageCard';
import { SnackProductCard } from './components/SnackProductCard';

export const Home = () => {
  const [states, setStates] = React.useState({
    product: '',
  });

  const styles = useAuthStyles();
  const { theme } = useTheme();
  return (
    <CommonBox>
      <View
        style={{
          marginTop:
            Platform.OS === 'android'
              ? Number(StatusBar.currentHeight) + 5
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
            moreStyle={styles.zip_heading}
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
        {/* <ScrollView
          showsHorizontalScrollIndicator={false}
          horizontal={true}
          contentContainerStyle={{ paddingHorizontal: 15 }}
          style={{ marginTop: 20 }}>
          {[1, 2, 3, 4, 5].map((item, index) => {
            return (
              <BannerCard
                key={index}
                url="https://picsum.photos/id/1/200/300"
                label="Shop Dairy Now!"
                text="Fresh Dairy at 25% Off!"
                subtext="Milk, Butter, Cheese & More - "
                subtext2="Limited Time Offer"
              />
            );
          })}
        </ScrollView> */}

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
            data={[1, 2, 3, 4, 5]}
            horizontal
            keyExtractor={(item, index) => index.toString()}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 15 }}
            renderItem={({ item, index }) => (
              <ProductCard
                key={index?.toString()}
                url="https://picsum.photos/id/1/200/300"
                label="Lays magic masala chips"
              />
            )}
          />
        </View>

        <View style={{ marginTop: 20 }}>
          <CommonText
            content="Snack Attack! Anytime Munchies"
            moreStyle={styles.most_loved}
          />
          {/* <View style={{ marginTop: 20 }}> */}
          <FlatList
            data={[1, 2, 3, 4, 5]}
            horizontal
            keyExtractor={(item, index) => index.toString()}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 15 }}
            renderItem={({ item, index }) => (
              <SnackProductCard
                key={index?.toString()}
                url="https://picsum.photos/id/1/200/300"
                label="apple"
              />
            )}
          />
          {/* </View> */}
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
                <BeverageCard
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
                <BeverageCard
                  key={index?.toString()}
                  url="https://picsum.photos/id/1/200/300"
                  name="Beverages"
                />
              );
            }}
          />
        </View>
      </ScrollView>
      {/* <View>
        <MyTabs />
      </View> */}
    </CommonBox>
  );
};
