import React, { useMemo } from 'react';
import { OrderStyle } from '../OrderStyle';
import { View, Text, Image, FlatList, ScrollView } from 'react-native';

const orders = [
  { id: 1, date: '2025-05-01', image: 'https://picsum.photos/id/1/200/300' },
  { id: 2, date: '2025-05-01', image: 'https://picsum.photos/id/1/200/300' },
  { id: 3, date: '2025-04-28', image: 'https://picsum.photos/id/1/200/300' },
  { id: 4, date: '2025-04-28', image: 'https://picsum.photos/id/1/200/300' },
  { id: 5, date: '2025-04-28', image: 'https://picsum.photos/id/1/200/300' },
];

// const normalizeDate = (dateString: string) => {
//   const d = new Date(dateString);
//   return d.toISOString().split('T')[0]; // "2025-03-05"
// };

const groupByDate = (data: typeof orders) => {
  const grouped: Record<string, typeof orders> = {};

  data.forEach(order => {
    if (!grouped[order.date]) {
      grouped[order.date] = [];
    }
    grouped[order.date].push(order);
  });

  return Object.keys(grouped)
    .sort((a, b) => new Date(b).getTime() - new Date(a).getTime())
    .map(date => ({ date, items: grouped[date] }));
};

const formatDate = (dateString: string) => {
  const d = new Date(dateString);
  return d.toLocaleDateString('en-GB', {
    weekday: 'long', // Tuesday
    day: '2-digit', // 01
    month: 'long', // May
    year: 'numeric', // 2025
  });
};

export const MyOrderList = () => {
  const groupedOrders = useMemo(() => groupByDate(orders), []);
  const styles = OrderStyle();

  return (
    <ScrollView>
      {groupedOrders.map(section => (
        <View key={section.date} style={styles.section}>
          <Text style={styles.header}>{formatDate(section.date)}</Text>

          <View style={styles.line} />

          <FlatList
            data={section.items}
            horizontal
            keyExtractor={order => order.id.toString()}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item: order }) => (
              <Image source={{ uri: order.image }} style={styles.image} />
            )}
          />
        </View>
      ))}
    </ScrollView>
  );
};
