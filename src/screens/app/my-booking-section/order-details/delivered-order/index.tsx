import {
  CommonBox,
  CommonHeader,
  CommonImage,
  CommonText,
  OrderSummary,
} from '@components';
import { Pixelate, responsiveHeight, SCREEN_WIDTH } from '@utils';
import { Platform, Pressable, Text, View } from 'react-native';
import { useDeliveredDetailsStyles } from './style';
import { useTheme } from '@themes';
import { OrderProduct } from '../component';
import LinearGradient from 'react-native-linear-gradient';
import React from 'react';
import Svg, {
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Text as SvgText,
  Line,
} from 'react-native-svg';
import { useNavs } from '@hooks';

export const DeliveredDetails = () => {
  const styles = useDeliveredDetailsStyles();
  const { theme } = useTheme();
  const productDetails = [
    {
      title: 'India gate gold standard classic basmati rice',
      image: 'https://tinyurl.com/3tp4fevh',
      weight: 10,
    },
    {
      title: 'Baskin Robbins Three Cheers.',
      image: 'https://tinyurl.com/3tp4fevh',
      weight: 450,
    },
    {
      title: '2x Foracort 200 Rotacaps',
      image: 'https://tinyurl.com/3tp4fevh',
      weight: 100,
    },
    {
      title: '2x Foracort 200 Rotacaps',
      image: 'https://tinyurl.com/3tp4fevh',
      weight: 100,
    },
  ];

  return (
    <>
      <CommonHeader title="Order Details" showBackButton={true} />
      <CommonBox>
        <View style={styles.header}>
          <CommonImage
            sourceType="localSvg"
            svgSource="delivered"
            width={20}
            height={20}
          />
          <CommonText
            content="Delivered Completed"
            size={16}
            color={theme.colors.primary}
          />
        </View>

        <View style={styles.container1}>
          <View style={styles.row}>
            <CommonText
              content="Order ID"
              size={16}
              color={theme.colors.text2}
            />
            <CommonText
              content="#28247579"
              size={16}
              color={theme.colors.text2}
              moreStyle={styles.value}
            />
          </View>

          <View style={styles.row}>
            <CommonText
              content="Order Place"
              size={16}
              color={theme.colors.text2}
            />

            <CommonText
              content="02 May 2025"
              size={16}
              color={theme.colors.text2}
              moreStyle={styles.value}
            />
          </View>

          <View style={styles.row}>
            <CommonText
              content="Payment Status"
              size={16}
              color={theme.colors.text2}
            />
            <View style={styles.paidBadge}>
              <CommonText
                content="Paid"
                size={16}
                color={theme.colors.sickGreen}
                moreStyle={styles.paidText}
              />
            </View>
          </View>
        </View>

        <View style={styles.container2}>
          <View style={styles.titleContainer}>
            <CommonText
              content="4 Ordered Items"
              size={16}
              color={theme.colors.text2}
              moreStyle={styles.title}
            />
            <Pressable
              onPress={() => {
                useNavs.navigate('ProductReturn');
              }}>
              <Svg height={20} width={120}>
                <Defs>
                  <SvgLinearGradient id="grad" x1="0" y1="0" x2="100%" y2="0">
                    <Stop
                      offset="0"
                      stopColor={theme.colors.gradient1}
                      stopOpacity="1"
                    />
                    <Stop
                      offset="1"
                      stopColor={theme.colors.gradient2}
                      stopOpacity="1"
                    />
                  </SvgLinearGradient>
                </Defs>

                <SvgText
                  fill="url(#grad)"
                  fontSize={14}
                  x="100%"
                  y="15"
                  textAnchor="end"
                  textDecoration="underline">
                  Return Product
                </SvgText>
                <Line
                  x1={Platform.OS === 'ios' ? 22 : 26}
                  y1="18"
                  x2="120"
                  y2="18"
                  stroke="url(#grad)"
                  strokeWidth="1"
                />
              </Svg>
            </Pressable>
          </View>
          <View style={styles.separator} />

          {productDetails.map((item, index) => (
            <OrderProduct
              key={index}
              title={item.title}
              image={item.image}
              weight={item.weight}
            />
          ))}

          <View style={styles.downloadInvoice}>
            <CommonText
              content="Download invoice"
              size={14}
              color={theme.colors.upload_button}
              moreStyle={styles.downloadInvoiceText}
            />
            <CommonImage
              sourceType="localSvg"
              svgSource="download_invoice"
              width={15}
              height={15}
            />
          </View>
        </View>
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          colors={[theme.colors.gradient11, theme.colors.gradient22]}
          style={styles.linearContainer}>
          <OrderSummary
            mrp={1800.0}
            savings={200}
            grossAmount={1600}
            deliveryFee="₹40"
            netPayable={1640}
          />
        </LinearGradient>

        <View style={styles.container3}>
          <CommonText
            content="Address Details"
            size={16}
            color={theme.colors.text2}
            moreStyle={styles.title}
          />
          <View style={styles.separator} />
          <CommonText
            content="Home 110015"
            size={18}
            color={theme.colors.deepIndigo}
          />
          <CommonText
            content="6391 Elgin St. Celina, Delaware 10299"
            size={14}
            color={theme.colors.productDescription}
            moreStyle={styles.address}
          />
        </View>

        <View style={styles.container3}>
          <View style={styles.needHelp}>
            <CommonText
              content="Need Help? "
              size={16}
              color={theme.colors.text2}
              moreStyle={styles.title}
            />
            <CommonText
              content="(Call us between 10am to 9pm)"
              size={14}
              color={theme.colors.upload_button}
            />
          </View>
          <View style={styles.separator} />
          <CommonText
            content="+91 8595820357"
            size={18}
            color={theme.colors.deepIndigo}
          />
        </View>
      </CommonBox>
    </>
  );
};
