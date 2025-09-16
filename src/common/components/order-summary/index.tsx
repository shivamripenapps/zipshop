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
        size={16}
        color={theme.colors.textMain}
        moreStyle={styles.header}
      />
      <View style={styles.separator} />

      <View style={styles.row}>
        <CommonText content="MRP" size={13} moreStyle={styles.label} />
        <CommonText content={`₹${mrp}`} size={13} moreStyle={styles.value} />
      </View>

      <View style={styles.row}>
        <CommonText content="Your Savings" size={13} moreStyle={styles.label} />
        <CommonText
          content={`- ₹${savings}`}
          size={13}
          moreStyle={styles.saving}
        />
      </View>

      <View style={styles.row}>
        <CommonText content="Gross Amount" size={13} moreStyle={styles.label} />
        <CommonText content={`₹${grossAmount}`} moreStyle={styles.value} />
      </View>

      <View style={styles.row}>
        <CommonText content="Delivery Fee" size={13} moreStyle={styles.label} />
        <CommonText content={`${deliveryFee}`} moreStyle={styles.value} />
      </View>

      <View style={styles.separator} />

      <View style={styles.row}>
        <CommonText
          content="Net Payable Amount"
          size={14}
          moreStyle={styles.netLabel}
        />
        <CommonText
          content={`₹${netPayable}`}
          size={14}
          moreStyle={styles.netValue}
        />
      </View>
    </View>
  );
};
