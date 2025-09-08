import { ButtonBottom, CommonBox, CommonHeader, CommonText } from '@components';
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
        <View style={styles.card}>
          <CommonText content="Order Summary" moreStyle={styles.header} />
          <View style={styles.separator} />

          <View style={styles.row}>
            <CommonText content="MRP" moreStyle={styles.label} />
            <CommonText content="₹1800.00" moreStyle={styles.value} />
          </View>

          <View style={styles.row}>
            <CommonText content="Your Savings" moreStyle={styles.label} />
            <CommonText content="- ₹200" moreStyle={styles.saving} />
          </View>

          <View style={styles.row}>
            <CommonText content="Gross Amount" moreStyle={styles.label} />
            <CommonText content="₹1324" moreStyle={styles.value} />
          </View>

          <View style={styles.row}>
            <CommonText content="Delivery Fee" moreStyle={styles.label} />
            <CommonText content="- ₹40" moreStyle={styles.saving} />
          </View>

          <View style={styles.separator} />

          <View style={styles.row}>
            <CommonText
              content="Net Payable Amount"
              moreStyle={styles.netLabel}
            />
            <CommonText content="₹1284" moreStyle={styles.netValue} />
          </View>
        </View>
      </CommonBox>
      <ButtonBottom
        title="Process to Check Out"
        onPress={() => useNavs.navigate('Checkout')}
      />
    </>
  );
};
