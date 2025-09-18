import React from 'react';
import { View } from 'react-native';
import { CommonText, CommonHeader, CommonImage } from '@components';
import { useTheme } from '@themes';
import { OrderStyle } from '../../app/my-order-list/OrderStyle';
import LinearGradient from 'react-native-linear-gradient';

export const OrderUpdate = () => {
  const { theme } = useTheme();
  const styles = OrderStyle();
  return (
    <>
      <CommonHeader title="Order Update" showBackButton={true} />
      <View style={styles.heading}>
        <View style={styles.heading_status}>
          <CommonText
            content="Current Status"
            color={theme.colors.subtext}
            size={14}
          />
          <CommonText content="Order Placed" size={22} />
        </View>
        <CommonImage
          sourceType="url"
          source="https://picsum.photos/id/1/200/300"
          width={65}
          height={65}
        />
      </View>

      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        colors={[theme.colors.gradient11, theme.colors.gradient22]}
        style={styles.linear}>
        <View style={styles.linear1}>
          <CommonImage
            sourceType="localSvg"
            svgSource="order_notify"
            width={20}
            height={20}
          />
          <CommonText
            content="Order will be delivered within 4 days once dispatched"
            size={13}
          />
        </View>
      </LinearGradient>

      <View style={styles.order_update}>
        <View style={styles.order_content}>
          <View style={styles.order_label}>
            <View style={styles.circle} />
            <CommonText
              content="Order Placed"
              size={16}
              color={theme.colors.deminBlue}
            />
          </View>
          <View style={styles.line1} />
        </View>
        <View style={styles.order_content}>
          <View style={styles.order_label}>
            <View style={styles.circle}>
              {/* <CommonImage
                sourceType="localSvg"
                svgSource="tick"
                width={20}
                height={20}
                color={theme.colors.primary}
              /> */}
            </View>
            <CommonText
              content="Order Packed"
              size={16}
              color={theme.colors.deminBlue}
            />
          </View>
          <View style={styles.line1} />
        </View>
        <View style={styles.order_content}>
          <View style={styles.order_label}>
            <View style={styles.circle} />
            <CommonText
              content="Order Shipped"
              size={16}
              color={theme.colors.deminBlue}
            />
          </View>
          <View style={styles.line1} />
        </View>
        <View style={styles.order_content}>
          <View style={styles.order_label}>
            <View style={styles.circle} />
            <CommonText
              content="Out For Delivery"
              size={16}
              color={theme.colors.deminBlue}
            />
          </View>
          <View style={styles.line1} />
        </View>
        <View style={styles.order_content}>
          <View style={styles.order_label}>
            <View style={styles.circle} />
            <CommonText
              content="Order Delivered"
              size={16}
              color={theme.colors.deminBlue}
            />
          </View>
        </View>
      </View>
    </>
  );
};
