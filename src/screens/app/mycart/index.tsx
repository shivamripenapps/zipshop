import {
  ButtonBottom,
  CommonBox,
  CommonHeader,
  CommonText,
  OrderSummary,
} from '@components';
import React, { useState } from 'react';
import { View } from 'react-native';
import CartProductItem from './components';
import { useMyCartStyles } from './style';
import { useNavs } from '@hooks';
export const MyCart = () => {
  const [qty, setQty] = useState(1);

  const styles = useMyCartStyles();
  const [cartItems, setCartItems] = useState([
    {
      id: '1',
      image: 'https://picsum.photos/id/1/200/300',
      title: 'India gate gold standard classic basmati rice',
      weight: '10 Kg',
      price: 900,
      oldPrice: 1000,
      quantity: 1,
    },
    {
      id: '2',
      image: 'https://picsum.photos/id/2/200/300',
      title: 'Fortune rozana super basmati rice',
      weight: '10 Kg',
      price: 900,
      oldPrice: 1000,
      quantity: 1,
    },
  ]);

  const handleIncrease = (id: string) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const handleDecrease = (id: string) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item,
      ),
    );
  };

  // Remove item
  const handleRemove = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <>
      <CommonHeader title={'Your Cart'} showBackButton={true} />
      <CommonBox moreStyles={styles.main}>
        <View style={styles.firstCart} />

        {cartItems.map((item, i) => (
          <CartProductItem
            key={item.id}
            index={i}
            arrLen={cartItems.length}
            image={item.image}
            title={item.title}
            weight={item.weight}
            price={item.price}
            oldPrice={item.oldPrice}
            quantity={item.quantity}
            onIncrease={() => handleIncrease(item.id)}
            onDecrease={() => handleDecrease(item.id)}
            onRemove={() => handleRemove(item.id)}
          />
        ))}
        {/* <OrderSummary
          mrp={1800.0}
          savings="200"
          grossAmount={1324}
          deliveryFee="- ₹40"
          netPayable={1284}
        /> */}
        <OrderSummary
          mrp={cartItems.reduce(
            (sum, item) => sum + item.oldPrice * item.quantity,
            0,
          )}
          savings={cartItems.reduce(
            (sum, item) => sum + (item.oldPrice - item.price) * item.quantity,
            0,
          )}
          grossAmount={cartItems.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0,
          )}
          deliveryFee="- ₹40"
          netPayable={
            cartItems.reduce(
              (sum, item) => sum + item.price * item.quantity,
              0,
            ) - 40
          }
        />
      </CommonBox>
      <ButtonBottom
        title="Process to Check Out"
        onPress={() => useNavs.navigate('Checkout')}
      />
    </>
  );
};
