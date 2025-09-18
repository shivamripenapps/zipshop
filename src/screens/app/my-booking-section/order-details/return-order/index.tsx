import {
  CommonBox,
  CommonHeader,
  CommonImage,
  CommonText,
  OrderSummary,
} from '@components';
import { View } from 'react-native';
import { useReturnDetailsStyles } from './style';
import { useTheme } from '@themes';
import { OrderProduct } from '../component';
import LinearGradient from 'react-native-linear-gradient';

export const ReturnDetails = () => {
  const styles = useReturnDetailsStyles();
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
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          colors={[theme.colors.refergradient1, theme.colors.refergradient2]}
          style={styles.header}>
          <CommonImage
            sourceType="localSvg"
            svgSource="return_order"
            width={24}
            height={24}
          />
          <CommonText
            content="Order Return on 02 May 2025"
            size={16}
            color={theme.colors.primary}
          />
        </LinearGradient>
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
              content="01 May 2025"
              size={16}
              color={theme.colors.text2}
              moreStyle={styles.value}
            />
          </View>
          <View style={styles.row}>
            <CommonText
              content="Refund ID"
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
              content="Return Option"
              size={16}
              color={theme.colors.text2}
            />
            <CommonText
              content="Home Pack-up"
              size={16}
              color={theme.colors.text2}
              moreStyle={styles.value}
            />
          </View>
          <View style={styles.row}>
            <CommonText
              content="Return Status"
              size={16}
              color={theme.colors.text2}
            />
            <CommonText
              content="Awaiting"
              size={16}
              color={theme.colors.text2}
              moreStyle={styles.value}
            />
          </View>
          <View style={styles.row}>
            <CommonText
              content="Payment Mode"
              size={16}
              color={theme.colors.text2}
            />
            <CommonText
              content="Online"
              size={16}
              color={theme.colors.text2}
              moreStyle={styles.value}
            />
          </View>
        </View>

        <View style={styles.container2}>
          <CommonText
            content="Return Ordered Items"
            size={16}
            color={theme.colors.text2}
            moreStyle={styles.title}
          />
          <View style={styles.separator} />

          {productDetails.map((item, index) => (
            <OrderProduct
              key={index}
              title={item.title}
              image={item.image}
              weight={item.weight}
            />
          ))}
        </View>
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          colors={[theme.colors.gradient11, theme.colors.gradient22]}
          style={styles.linearContainer}>
          <View style={styles.refundRow}>
            <CommonText
              content="Total Refund Amount"
              size={16}
              color={theme.colors.text2}
            />
            <CommonText
              content="₹1640"
              size={16}
              color={theme.colors.text2}
              moreStyle={styles.title}
            />
          </View>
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
