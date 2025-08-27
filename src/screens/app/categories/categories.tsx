import React from 'react';
import { View, Platform, StatusBar, FlatList } from 'react-native';
import { CommonText, CommonBox, BevarageCard } from '@components';
import { useAppStyles } from '../home/Home_styles';
import { useAuthStyles } from 'src/screens/auth/Auth_Styles';
import { useTheme } from '@themes';
import { Search } from '@icons';

export const Categories = () => {
  const styles = useAppStyles();
  const authstyles = useAuthStyles();
  const { theme } = useTheme();

  return (
    <CommonBox>
      <View
        style={{
          marginTop:
            Platform.OS === 'android'
              ? Number(StatusBar.currentHeight) + 5
              : 60,
          marginHorizontal: 25,
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <CommonText
            content="Categories"
            size={24}
            moreStyle={authstyles.zip_heading}
          />
          <Search height={20} width={20} />
        </View>
      </View>
      <View style={{ marginTop: 20 }}>
        <CommonText
          content="STAPLES AND GRAINS"
          moreStyle={styles.most_loved}
        />
        <FlatList
          showsHorizontalScrollIndicator={false}
          horizontal={true}
          contentContainerStyle={{ paddingHorizontal: 15 }}
          data={[1, 2, 3, 4, 5]}
          renderItem={({ item, index }) => {
            return (
              <BevarageCard
                key={index?.toString()}
                url="https://picsum.photos/id/1/200/300"
                name="Beverages"
              />
            );
          }}
        />
        <FlatList
          showsHorizontalScrollIndicator={false}
          horizontal={true}
          contentContainerStyle={{ paddingHorizontal: 15 }}
          data={[1, 2, 3, 4, 5]}
          renderItem={({ item, index }) => {
            return (
              <BevarageCard
                key={index?.toString()}
                url="https://picsum.photos/id/1/200/300"
                name="Beverages"
              />
            );
          }}
        />
      </View>

      <View style={{ marginTop: 20 }}>
        <CommonText content="BEVERAGES" moreStyle={styles.most_loved} />
        <FlatList
          showsHorizontalScrollIndicator={false}
          horizontal={true}
          contentContainerStyle={{ paddingHorizontal: 15 }}
          data={[1, 2, 3, 4, 5]}
          renderItem={({ item, index }) => {
            return (
              <BevarageCard
                key={index?.toString()}
                url="https://picsum.photos/id/1/200/300"
                name="Beverages"
              />
            );
          }}
        />
        <FlatList
          showsHorizontalScrollIndicator={false}
          horizontal={true}
          contentContainerStyle={{ paddingHorizontal: 15 }}
          data={[1, 2, 3, 4, 5]}
          renderItem={({ item, index }) => {
            return (
              <BevarageCard
                key={index?.toString()}
                url="https://picsum.photos/id/1/200/300"
                name="Beverages"
              />
            );
          }}
        />
      </View>
    </CommonBox>
  );
};
