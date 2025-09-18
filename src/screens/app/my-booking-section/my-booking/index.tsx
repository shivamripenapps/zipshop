import { CommonBox, CommonHeader, CommonText } from '@components';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { useState } from 'react';
import { OrderCard } from './component';
import { useMyBookingsStyles } from './style';
import { useNavs } from '@hooks';

export const MyBookings = () => {
  const [selectedTab, setSelectedTab] = useState('Ongoing');
  const tabs = ['Ongoing', 'Delivered', 'Cancelled', 'Returned'];

  const styles = useMyBookingsStyles();
  const orders = [
    {
      orderId: '#28247579',
      orderDate: '01 May 2025',
      productImages: [
        'https://tinyurl.com/3tp4fevh',
        'https://tinyurl.com/3tp4fevh',
        'https://tinyurl.com/3tp4fevh',
        'https://tinyurl.com/3tp4fevh',
      ],
      productDescriptions: [
        'India gate gold standard classic basmati rice',
        'Baskin Robbins Three Cheers Chocolate',
        "Lay's Classic Magic Chips",
        'Milletbank Instant Noodles',
      ],
      totalPrice: 1864,
      reOrder: () => {},
    },
    {
      orderId: '#28247580',
      orderDate: '01 May 2025',
      productImages: [
        'https://tinyurl.com/3tp4fevh',
        'https://tinyurl.com/3tp4fevh',
        'https://tinyurl.com/3tp4fevh',
        'https://tinyurl.com/3tp4fevh',
      ],
      productDescriptions: [
        'India gate gold standard classic basmati rice',
        'Baskin Robbins Three Cheers Chocolate',
        "Lay's Classic Magic Chips",
        'Milletbank Instant Noodles',
      ],
      totalPrice: 1864,
      reOrder: () => {},
    },
  ];

  const renderBookings = () => {
    if (selectedTab === 'Ongoing') {
      return (
        <>
          {orders.map((order, index) => (
            <OrderCard
              key={order.orderId}
              orderId={order.orderId}
              date={order.orderDate}
              productImages={order.productImages}
              productDescriptions={order.productDescriptions}
              totalPrice={order.totalPrice}
              onPress={() => {
                useNavs.navigate('OngoingDetails');
              }}
            />
          ))}
        </>
      );
    } else if (selectedTab === 'Delivered') {
      return (
        <>
          {orders.map((order, index) => (
            <OrderCard
              key={order.orderId}
              orderId={order.orderId}
              date={order.orderDate}
              productImages={order.productImages}
              productDescriptions={order.productDescriptions}
              totalPrice={order.totalPrice}
              onPress={() => {
                useNavs.navigate('DeliveredDetails');
              }}
              reOrder={order.reOrder}
            />
          ))}
        </>
      );
    } else if (selectedTab === 'Cancelled') {
      return (
        <>
          {orders.map((order, index) => (
            <OrderCard
              key={order.orderId}
              orderId={order.orderId}
              date={order.orderDate}
              productImages={order.productImages}
              productDescriptions={order.productDescriptions}
              totalPrice={order.totalPrice}
              onPress={() => {
                useNavs.navigate('CancelledDetails');
              }}
              reOrder={order.reOrder}
            />
          ))}
        </>
      );
    } else if (selectedTab === 'Returned') {
      return (
        <>
          {orders.map((order, index) => (
            <OrderCard
              key={order.orderId}
              orderId={order.orderId}
              date={order.orderDate}
              productImages={order.productImages}
              productDescriptions={order.productDescriptions}
              totalPrice={order.totalPrice}
              onPress={() => {
                useNavs.navigate('ReturnDetails');
              }}
            />
          ))}
        </>
      );
    }
  };

  return (
    <>
      <CommonHeader title={'My Bookings'} showBackButton={true} />
      <CommonBox moreStyles={styles.main}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.container}>
          {tabs.map(tab => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tab,
                selectedTab === tab ? styles.activeTab : styles.inactiveTab,
              ]}
              onPress={() => setSelectedTab(tab)}>
              <CommonText
                content={tab}
                size={16}
                moreStyle={[
                  styles.tabText,
                  selectedTab === tab
                    ? styles.activeTabText
                    : styles.inactiveTabText,
                ]}
              />
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={{}}>{renderBookings()}</View>
      </CommonBox>
    </>
  );
};
