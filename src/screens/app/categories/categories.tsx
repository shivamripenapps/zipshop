// import React from 'react';
// import { View, FlatList } from 'react-native';
// import { CommonBox } from '@components';
// import { useTheme } from '@themes';
// import { CommonHeader } from 'src/common/components/common-header/Commonheader';
// import { responsiveWidth } from '@utils';
// import { BevarageCard, ProductCard } from '@components';

// const categories = Array.from({ length: 14 }, (_, i) => ({
//   id: 1 + 1,
//   name: 'Atta & Rice',
//   image: 'https://picsum.photos/id/1/200/300',
// }));

// const product_card = Array.from({ length: 10 }, (_, i) => ({
//   id: i + 1,
//   url: 'https://picsum.photos/id/1/200/300',
//   label: 'India Gate Rozzana Lite',
//   price: 100,
//   originalPrice: 200,
//   weight: '1 Kg',
// }));
// export const Categories = () => {
//   const { theme } = useTheme();

//   return (
//     <CommonBox>
//       <CommonHeader title="Atta & Rice" showBackButton={true} />

//       <View style={{ flexDirection: 'row', marginTop: 10 }}>
//         {/* LEFT: Category List */}
//         <FlatList
//           data={categories}
//           // scrollEnabled
//           keyExtractor={item => item.id.toString()}
//           style={{
//             width: responsiveWidth(25),
//           }}
//           renderItem={({ item }) => (
//             <BevarageCard url={item.image} name={item.name} />
//           )}
//         />
//         <FlatList
//           data={product_card}
//           keyExtractor={(item, index) => index.toString()}
//           numColumns={2}
//           contentContainerStyle={{ padding: responsiveWidth(2) }}
//           renderItem={({ item, index }) => (
//             <ProductCard
//               key={index.toString()}
//               url={item.url}
//               label={item.label}
//               price={item.price}
//               originalPrice={item.originalPrice}
//               weight={item.weight}
//             />
//           )}
//         />
//       </View>
//     </CommonBox>
//   );
// };

import React from 'react';
import { View, FlatList } from 'react-native';
import { CommonBox } from '@components';
import { useTheme } from '@themes';
import { CommonHeader } from 'src/common/components/common-header/Commonheader';
import { responsiveWidth } from '@utils';
import { BevarageCard, ProductCard } from '@components';

const categories = Array.from({ length: 14 }, (_, i) => ({
  id: i + 1,
  name: 'Atta & Rice',
  image: 'https://picsum.photos/id/1/200/300',
}));

const product_card = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  url: 'https://picsum.photos/id/1/200/300',
  label: 'India Gate Rozzana Lite',
  price: 100,
  originalPrice: 200,
  weight: '1 Kg',
}));
export const Categories = () => {
  const { theme } = useTheme();

  return (
    <>
      <CommonHeader title="Atta & Rice" showBackButton={true} />
      <View style={{ flexDirection: 'row', flex: 1, marginTop: 10 }}>
        <View>
          {/* LEFT: Category List */}
          <FlatList
            // indicatorStyle='orange'
            scrollEnabled
            data={categories}
            keyExtractor={item => item.id.toString()}
            style={{
              width: responsiveWidth(25),
            }}
            renderItem={({ item }) => (
              <BevarageCard url={item.image} name={item.name} />
            )}
          />
        </View>
        {/* RIGHT: Products Grid */}
        <FlatList
          data={product_card}
          keyExtractor={(item, index) => index.toString()}
          numColumns={2}
          contentContainerStyle={{ padding: responsiveWidth(2) }}
          renderItem={({ item, index }) => (
            <ProductCard
              key={index.toString()}
              url={item.url}
              label={item.label}
              price={item.price}
              originalPrice={item.originalPrice}
              weight={item.weight}
            />
          )}
        />
      </View>
    </>
  );
};
