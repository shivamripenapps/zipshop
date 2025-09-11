import React, { useState } from 'react';
import { View, FlatList } from 'react-native';
import { CommonBox, CommonHeader } from '@components';
import { useTheme } from '@themes';
import { responsiveWidth } from '@utils';
import { BevarageCard, ProductCard } from '@components';
import { ProductBottomModal } from './components/product-bottom-modal';
import { PaymentSuccessModal } from './components/payment-successful-modal';
import { AddAddressModal } from '../add-address-modal';
import { AddAddressWithMapModal } from '../add-address-modal/components';

const categories = Array.from({ length: 14 }, (_, i) => ({
  id: i + 1,
  name: 'Atta & Rice',
  image: 'https://picsum.photos/id/1/200/300',
}));

const product_card = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  url: 'https://picsum.photos/id/1/200/300',
  label: 'India Gate Rozzana Lite',
  price: 100,
  originalPrice: 200,
  weight: '1 Kg',
}));
export const Categories = () => {
  const { theme } = useTheme();
  const [showProductModal, setShowProductModal] = useState(false);
  return (
    <>
      <CommonHeader title="Atta & Rice" showBackButton={true} />
      {/* <ProductBottomModal
        visible={showProductModal}
        onClose={() => setShowProductModal(false)}
      /> */}
      <PaymentSuccessModal
        visible={showProductModal}
        onClose={() => setShowProductModal(false)}
        amount={1640}
      />

      {/* <AddAddressModal
        visible={showProductModal}
        onClose={() => setShowProductModal(false)}
      /> */}
      {/* <AddAddressWithMapModal
        visible={showProductModal}
        onClose={() => setShowProductModal(false)}
        initialAddress="63, NoidaRoad"
        detailedAddress="D Blok, sector 63, Noida, Uttar Pradesh, India"
        onSave={data => console.log('Saved Address:', data)}
      /> */}

      <View style={{ flexDirection: 'row', flex: 1, marginTop: 10 }}>
        <View>
          {/* LEFT: Category List */}
          <FlatList
            // indicatorStyle='orange'
            scrollEnabled
            data={categories}
            keyExtractor={item => item.id.toString()}
            style={{
              width: responsiveWidth(25),
            }}
            renderItem={({ item }) => (
              <BevarageCard url={item.image} name={item.name} />
            )}
          />
        </View>
        {/* RIGHT: Products Grid */}
        <FlatList
          data={product_card}
          keyExtractor={(item, index) => index.toString()}
          numColumns={2}
          contentContainerStyle={{ padding: responsiveWidth(2) }}
          renderItem={({ item, index }) => (
            <ProductCard
              key={index.toString()}
              url={item.url}
              label={item.label}
              price={item.price}
              originalPrice={item.originalPrice}
              weight={item.weight}
              onPress={() => {
                setShowProductModal(true);
                console.log('pressed');
              }}
            />
          )}
        />
      </View>
    </>
  );
};
