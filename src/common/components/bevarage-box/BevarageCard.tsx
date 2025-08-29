import React from 'react';
import { View } from 'react-native';
import { CommonImage, CommonText } from '@components';
import { useTheme } from '@themes';
import { useBevStyles } from './bevarage';
import LinearGradient from 'react-native-linear-gradient';
import { responsiveHeight, responsiveWidth } from '@utils';

type Props2 = {
  url: string;
  name: string;
};

export const BevarageCard: React.FC<Props2> = ({ url = '', name = '' }) => {
  const styles = useBevStyles();
  const { theme } = useTheme();

  return (
    <View style={styles.beverageCardContainer}>
      {/* Image container */}
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        colors={[theme.colors.gradient11, theme.colors.gradient22]}
        style={{
          width: responsiveWidth(25),
          height: responsiveHeight(10),
          borderRadius: 10,
          // opacity: 0.7,
        }}>
        {/* <View style={styles.beverageImageBox}> */}
        <CommonImage
          sourceType="url"
          source={url}
          width={'100%'}
          height={'100%'}
          moreStyles={{
            backgroundColor: theme.colors.transparent0,
            paddingVertical: responsiveHeight(1),
            paddingHorizontal: responsiveWidth(1),
          }}
        />
        {/* </View> */}
      </LinearGradient>
      {/* <View style={styles.beverageImageBox}>
        <CommonImage
          sourceType="url"
          source={url}
          width={'100%'}
          height={'100%'}
        />
      </View> */}
      <CommonText
        content={name}
        size={10}
        color={theme.colors.secondary}
        moreStyle={styles.beverageNameText}
      />
    </View>
  );
};

// //bevarge container --> (2)image container + 1 text container

// import React from 'react';
// import { TouchableOpacity, View } from 'react-native';
// import { CommonImage, CommonText } from '@components';
// import { useBevStyles } from './bevarage';
// import { useTheme } from '@themes';
// import { responsiveHeight } from '@utils';
// import { Like, Additem, Wishlist } from '@icons';
// import LinearGradient from 'react-native-linear-gradient';

// type Props = {
//   url: string;
//   label: string;
//   price?: number;
//   originalPrice?: number;
//   weight?: string;
//   discountedPrice?: string;
// };

// export const ProductCard: React.FC<Props> = ({
//   url = '',
//   label = '',
//   price = 0,
//   originalPrice = 0,
//   weight = '1 Kg',
//   discountedPrice = '20% Off',
// }) => {
//   const styles = useBevStyles();
//   const { theme } = useTheme();

//   return (
//     <View style={styles.pcContainer}>
//       <View style={styles.pcImageContainer}>
//         <CommonImage
//           sourceType="url"
//           source={url}
//           width={'100%'}
//           height={'100%'}
//           resizeMode="cover"
//         />

//         <TouchableOpacity
//           style={styles.pcImageOverlay}
//           onPress={() => console.log('Heart tapped')}>
//           <Wishlist width={25} height={25} />
//         </TouchableOpacity>

//         <View style={styles.pcDiscountBadge}>
//           <CommonText
//             content={discountedPrice}
//             size={10}
//             color={theme.colors.primary}
//           />
//         </View>
//       </View>

//       {/* text container */}

//       <View style={styles.pcWeightContainer}>
//         <CommonText
//           content={weight}
//           size={12}
//           color="black"
//           moreStyle={styles.pcWeight}
//         />
//       </View>

//       <CommonText
//         content={label}
//         color={theme.colors.black}
//         size={14}
//         moreStyle={styles.pcName}
//       />

//       <View style={styles.pcPriceSection}>
//         <CommonText
//           content={`₹${price}`}
//           size={16}
//           color={theme.colors.black}
//           moreStyle={styles.pcPrice}
//         />
//         <CommonText
//           content={`₹${originalPrice}`}
//           size={14}
//           color={theme.colors.subtext}
//           moreStyle={styles.pcStrikePrice}
//         />
//       </View>

//       <TouchableOpacity onPress={() => console.log('add to cart')}>
//         <LinearGradient
//           colors={[theme.colors.gradient1, theme.colors.gradient2]}
//           start={{ x: 0, y: 0 }}
//           end={{ x: 1, y: 1 }}
//           style={styles.pcImageadditem}>
//           <Additem width={16} height={16} />
//         </LinearGradient>
//       </TouchableOpacity>
//     </View>
//     // </View>
//   );
// };
