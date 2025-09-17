import React from 'react';
import { View, StyleSheet } from 'react-native';
import { CommonText } from '@components';
import { useOrderSummaryStyles } from './style';
import { useTheme } from '@themes';

type OrderSummaryProps = {
  mrp: number;
  savings: string | number;
  grossAmount: number;
  deliveryFee: string;
  netPayable: number;
};

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  mrp,
  savings,
  grossAmount,
  deliveryFee,
  netPayable,
}) => {
  const styles = useOrderSummaryStyles();
  const { theme } = useTheme();
  return (
    <View style={styles.card}>
      <CommonText
        content="Order Summary"
        size={18}
        color={theme.colors.textMain}
        moreStyle={styles.header}
      />
      <View style={styles.separator} />

      <View style={styles.row}>
        <CommonText
          content="MRP"
          size={16}
          color={theme.colors.productDescription}
        />
        <CommonText
          content={`₹${mrp}`}
          size={16}
          color={theme.colors.textMain}
        />
      </View>

      <View style={styles.row}>
        <CommonText
          content="Your Savings"
          size={16}
          color={theme.colors.productDescription}
        />
        <CommonText
          content={`- ₹${savings}`}
          size={16}
          color={theme.colors.discountedPrice}
        />
      </View>

      <View style={styles.row}>
        <CommonText
          content="Gross Amount"
          size={16}
          color={theme.colors.productDescription}
        />
        <CommonText content={`₹${grossAmount}`} color={theme.colors.textMain} />
      </View>

      <View style={styles.row}>
        <CommonText
          content="Delivery Fee"
          size={16}
          color={theme.colors.productDescription}
        />
        <CommonText content={`${deliveryFee}`} color={theme.colors.textMain} />
      </View>

      <View style={styles.separator} />

      <View style={styles.row}>
        <CommonText
          content="Net Payable Amount"
          size={16}
          color={theme.colors.textMain}
        />
        <CommonText
          content={`₹${netPayable}`}
          size={20}
          color={theme.colors.textMain}
          moreStyle={styles.netValue}
        />
      </View>
    </View>
  );
};
