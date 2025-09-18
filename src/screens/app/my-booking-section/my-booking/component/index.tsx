import { CommonButton, CommonImage, CommonText } from '@components';
import { Pixelate, SCREEN_WIDTH } from '@utils';
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  Pressable,
} from 'react-native';
import { useOrderCardStyles } from './style';
import { useTheme } from '@themes';

type Props = {
  orderId: string;
  date: string;
  productImages: string[];
  productDescriptions: string[];
  totalPrice: number;
  onPress?: () => void;
  reOrder?: () => void;
};

export const OrderCard = ({
  orderId,
  date,
  productImages,
  productDescriptions,
  totalPrice,
  onPress,
  reOrder,
}: Props) => {
  const remainingCount = productDescriptions.length - 2;
  const styles = useOrderCardStyles();
  const { theme } = useTheme();
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <CommonText
          content={'Order ID ' + orderId}
          size={16}
          moreStyle={styles.orderId}
        />
        <CommonText
          content={'On ' + date}
          size={14}
          color={theme.colors.subtext}
        />
      </View>
      <FlatList
        data={productImages}
        horizontal
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View key={index} style={styles.productImageContainer}>
            <CommonImage
              sourceType="url"
              source={item}
              width={35}
              height={45}
              resizeMode="cover"
            />
          </View>
        )}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.productImages}
      />

      <View style={styles.productInfo}>
        {productDescriptions.length > 0 && (
          <Text style={styles.productText}>
            <Text style={styles.bullet}>•</Text> {productDescriptions[0]}
          </Text>
        )}

        {productDescriptions.length > 1 && (
          <View style={styles.firstProductDetail}>
            <Text style={styles.productText}>
              <Text style={styles.bullet}>•</Text>{' '}
              {productDescriptions[1].substring(0, 27) + '...'}
            </Text>

            {remainingCount > 1 && (
              <Pressable onPress={onPress}>
                <Text style={styles.moreText}>+{remainingCount} more</Text>
              </Pressable>
            )}
          </View>
        )}
      </View>

      <View style={styles.footerContainer}>
        <View style={styles.footer}>
          <CommonImage
            sourceType="localSvg"
            svgSource="rupee"
            width={18}
            height={18}
          />
          <Text style={styles.totalPrice}>
            Total Price <Text style={styles.amount}>₹{totalPrice}</Text>
          </Text>
        </View>

        {reOrder && (
          <CommonButton
            label="Re Order"
            onPress={reOrder}
            width={80}
            height={30}
            textSize={14}
            textColor={theme.colors.primary}
            onLongPress={reOrder}
            moreButtonStyle={styles.reOrderButton}
          />
        )}
      </View>
    </View>
  );
};
