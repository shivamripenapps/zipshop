import {
  ButtonBottom,
  CommonBox,
  CommonHeader,
  CommonImage,
  CommonText,
} from '@components';
import CheckoutProductItem from './components';
import { useCheckoutStyles } from './style';
import { Pressable, View } from 'react-native';
import { useState } from 'react';
import { useNavs } from '@hooks';
import { useTheme } from '@themes';
import { Pixelate } from '@utils';

export const Checkout = () => {
  const styles = useCheckoutStyles();
  const [selected, setSelected] = useState<string | null>(null);

  const [selectedAddress, setSelectedAddress] = useState<string>('Home');
  const [useWallet, setUseWallet] = useState(false);

  const [showAllProducts, setShowAllProducts] = useState(false);
  const { theme } = useTheme();

  const methods = [
    'Cash on Delivery',
    'Pay Online at Delivery',
    'Online Payment',
  ];
  const addresses = [
    {
      type: 'Home',
      details:
        '8502, Preston Road, Inglewood, Maine Bay, Juneau, Alaska, US - 99801',
    },
    {
      type: 'Office',
      details:
        '1247, Elmwood Avenue, Ridgefield, Hudson Lane, Sacramento, California, US - 95814',
    },
  ];

  const cartItems = [
    {
      id: '1',
      image:
        '/Users/ripenapps/Documents/rn_projects/RN_Test/rn_testing/src/assets/images/product2.png',
      title: 'India gate gold standard classic basmati rice',
      weight: '10 Kg',
      price: '900',
      oldPrice: 1000,
      quantity: 1,
    },
    {
      id: '2',
      image: 'https://picsum.photos/id/1/200/300',
      title: 'Organic wheat flour',
      weight: '5 Kg',
      price: '500',
      oldPrice: 600,
      quantity: 2,
    },
    {
      id: '3',
      image: 'https://picsum.photos/id/1/200/300',
      title: 'Sunflower oil pouch',
      weight: '1 Liter',
      price: '300',
      oldPrice: 350,
      quantity: 1,
    },
  ];

  return (
    <>
      <CommonHeader title="Checkout" showBackButton={true} />
      <CommonBox moreStyles={styles.main}>
        {(showAllProducts ? cartItems : cartItems.slice(0, 1)).map(item => (
          <CheckoutProductItem
            key={item.id}
            image={item.image}
            title={item.title}
            weight={item.weight}
            price={item.price}
            oldPrice={item.oldPrice}
            quantity={item.quantity}
          />
        ))}
        <Pressable
          onPress={() => setShowAllProducts(prev => !prev)}
          style={styles.toggle}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <CommonText
              content={
                showAllProducts
                  ? 'Hide items ^'
                  : `View ${cartItems.length - 1} more items`
              }
              color={theme.colors.upload_button}
              size={Pixelate.fontPixel(14)}
              moreStyle={styles.toggleText}
            />
            {!showAllProducts && (
              <CommonImage
                sourceType="localSvg"
                svgSource="down_arrow"
                width={16}
                height={16}
                moreStyles={styles.toggleIcon}
              />
            )}
          </View>
        </Pressable>

        <View style={styles.card}>
          <CommonText
            content={'Payment Method'}
            size={Pixelate.fontPixel(16)}
            color={theme.colors.textMain}
            moreStyle={styles.header}
          />
          <View style={styles.separator} />
          {methods.map(method => (
            <Pressable
              key={method}
              style={styles.optionRow}
              onPress={() => setSelected(method)}>
              <View style={styles.radioOuter}>
                {selected === method && <View style={styles.radioInner} />}
              </View>
              <CommonText
                content={method}
                size={Pixelate.fontPixel(15)}
                color={theme.colors.radioText}
              />
            </Pressable>
          ))}
        </View>
        <View style={styles.deliveryContainer}>
          <View style={styles.row}>
            <CommonText content="Delivery To" moreStyle={styles.header} />
            <CommonText
              content="+ Add New Address"
              size={Pixelate.fontPixel(14)}
              color={theme.colors.upload_button}
            />
          </View>
          {addresses.map(addr => (
            <Pressable
              key={addr.type}
              style={[
                styles.addressCard,
                selectedAddress === addr.type && styles.addressSelected,
              ]}
              onPress={() => setSelectedAddress(addr.type)}>
              <View style={styles.addressRadio}>
                <CommonText
                  content={addr.type}
                  size={Pixelate.fontPixel(15)}
                  color={theme.colors.textMain}
                  moreStyle={styles.addressTitle}
                />
                <CommonText
                  content={addr.details}
                  size={Pixelate.fontPixel(13)}
                  color={theme.colors.subtext}
                />
              </View>
              <View
                style={[
                  styles.radioOuter,
                  selectedAddress === addr.type && styles.addressSelected,
                ]}>
                {selectedAddress === addr.type && (
                  <View style={styles.radioInner} />
                )}
              </View>
            </Pressable>
          ))}
        </View>
        <View
          style={[
            styles.walletRow,
            useWallet && useWallet && styles.walletAmountSelected,
          ]}>
          <View style={styles.walletIcon}>
            <CommonImage
              sourceType="localSvg"
              svgSource="checkout_wallet"
              width={24}
              height={24}
            />
          </View>

          <CommonText
            content="243"
            size={Pixelate.fontPixel(15)}
            color={theme.colors.text2}
            moreStyle={styles.walletAmount}
          />

          <Pressable
            style={[
              styles.checkboxOuter,
              useWallet && styles.walletAmountSelected,
            ]}
            onPress={() => setUseWallet(prev => !prev)}>
            {useWallet && <View style={styles.checkboxInner} />}
          </Pressable>
        </View>
        <View style={styles.card}>
          <CommonText content="Order Summary" moreStyle={styles.header} />
          <View style={styles.separator} />

          <View style={styles.row}>
            <CommonText
              content="MRP"
              size={Pixelate.fontPixel(13)}
              color={theme.colors.productDescription}
            />

            <CommonText
              content="₹1800.00"
              size={Pixelate.fontPixel(13)}
              color={theme.colors.textMain}
            />
          </View>

          <View style={styles.row}>
            <CommonText
              content="Your Savings"
              size={Pixelate.fontPixel(13)}
              color={theme.colors.productDescription}
            />
            <CommonText content="- ₹200" moreStyle={styles.saving} />
          </View>

          <View style={styles.row}>
            <CommonText
              content="Gross Amount"
              size={Pixelate.fontPixel(13)}
              color={theme.colors.productDescription}
            />
            <CommonText
              content="₹1600"
              size={Pixelate.fontPixel(13)}
              color={theme.colors.textMain}
            />
          </View>

          <View style={styles.row}>
            <CommonText
              content="Delivery Fee"
              size={Pixelate.fontPixel(13)}
              color={theme.colors.productDescription}
            />
            <CommonText
              content="₹40"
              size={Pixelate.fontPixel(13)}
              color={theme.colors.textMain}
            />
          </View>

          <View style={styles.separator} />

          <View style={styles.row}>
            <CommonText
              content="Net Payable Amount"
              size={Pixelate.fontPixel(14)}
              color={theme.colors.textMain}
              moreStyle={styles.netLabel}
            />
            <CommonText
              content="₹1640"
              size={Pixelate.fontPixel(14)}
              color={theme.colors.textMain}
              moreStyle={styles.netValue}
            />
          </View>
        </View>
      </CommonBox>
      <ButtonBottom
        title="Click To Pay"
        onPress={() => {
          useNavs.reset({
            index: 0,
            routes: [
              { name: 'BottomTab', state: { routes: [{ name: 'Products' }] } },
            ],
          });
        }}
      />
    </>
  );
};
