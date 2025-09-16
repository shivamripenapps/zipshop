import { CommonBox, CommonHeader, CommonImage, CommonText } from '@components';
import { SCREEN_WIDTH } from '@utils';
import { Text, View } from 'react-native';
import { useOngoingDetailsStyles } from './style';
import { useTheme } from '@themes';
import { OrderProduct } from '../component';

export const OngoingDetails = () => {
  const styles = useOngoingDetailsStyles();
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
            svgSource="order_ongoing"
            width={24}
            height={24}
          />
          <CommonText
            content="Delivered on Mon, 02 May 2025"
            size={16}
            color={theme.colors.primary}
          />
        </View>

        <View style={styles.container1}>
          <View style={styles.row}>
            <CommonText
              content="Order Status"
              size={16}
              color={theme.colors.text2}
            />
            <CommonText
              content="Pending"
              size={16}
              color={theme.colors.vividOrange}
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
          <CommonText
            content="4 Ordered Items"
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
      </CommonBox>
    </>
  );
};
