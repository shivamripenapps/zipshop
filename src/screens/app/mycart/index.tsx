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
  return (
    <>
      <CommonHeader title={'Your Cart'} showBackButton={true} />
      <CommonBox moreStyles={styles.main}>
        <View style={styles.firstCart} />
        {Array(5)
          .fill(0)
          .map((_, i) => (
            <CartProductItem
              key={i?.toString()}
              index={i}
              arrLen={5}
              image="https://picsum.photos/id/1/200/300"
              title="India gate gold standard classic basmati rice"
              weight="10 Kg"
              price={'900'}
              oldPrice={1000}
              quantity={qty}
              onIncrease={() => setQty(q => q + 1)}
              onDecrease={() => setQty(q => Math.max(1, q - 1))}
            />
          ))}
        <OrderSummary
          mrp={1800.0}
          savings="200"
          grossAmount={1324}
          deliveryFee="- ₹40"
          netPayable={1284}
        />
      </CommonBox>
      <ButtonBottom
        title="Process to Check Out"
        onPress={() => useNavs.navigate('Checkout')}
      />
    </>
  );
};
