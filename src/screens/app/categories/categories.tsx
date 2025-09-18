import React from 'react';
import { View, FlatList } from 'react-native';
import { CommonHeader } from '@components';
import { responsiveWidth } from '@utils';
import { BevarageCard, ProductCard } from '@components';
import { ProductBottomModal } from './components/product-bottom-modal';
import { PaymentSuccessModal } from './components/payment-successful-modal';
import { ViewCartButton } from './components/view-cart';
import { useCategoriesStyles } from './CategoriesStyle';
import { useRoute, RouteProp } from '@react-navigation/native';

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

type CategoriesRouteParams = {
  Categories: {
    showSuccessModal?: boolean;
  };
};

export const Categories = () => {
  const styles = useCategoriesStyles();

  const route = useRoute<RouteProp<CategoriesRouteParams, 'Categories'>>();

  const initialShowSuccessModal = route.params?.showSuccessModal ?? false;

  const [states, setStates] = React.useState({
    product: '',
    showSuccessModal: initialShowSuccessModal,
    showProductModal: false,
    showCart: false,
  });

  return (
    <>
      <CommonHeader title="Atta & Rice" showBackButton={true} />
      <ProductBottomModal
        visible={states.showProductModal}
        onClose={() =>
          setStates({ ...states, showProductModal: false, showCart: true })
        }
      />
      <PaymentSuccessModal
        visible={states.showSuccessModal}
        onClose={() => setStates({ ...states, showSuccessModal: false })}
        amount={1640}
      />

      <View style={styles.container}>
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
          contentContainerStyle={styles.contentContainer}
          renderItem={({ item, index }) => (
            <ProductCard
              key={index.toString()}
              url={item.url}
              label={item.label}
              price={item.price}
              originalPrice={item.originalPrice}
              weight={item.weight}
              onPress={() => setStates({ ...states, showProductModal: true })}
            />
          )}
        />
        {states.showCart && (
          <View style={styles.cartContainer}>
            <ViewCartButton />
          </View>
        )}
      </View>
    </>
  );
};
