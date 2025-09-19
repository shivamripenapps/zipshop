import React, { useState } from 'react';
import { View, Pressable } from 'react-native';
import { useReturnProductStyles } from '../styles_return';
import {
  ButtonBottom,
  CommonBox,
  CommonHeader,
  CommonImage,
  CommonText,
} from '@components';
import { useNavs } from '@hooks';
import { OrderProduct } from '../../my-booking-section/order-details/component';
import { useTheme } from '@themes';

const product_return = [
  {
    id: 1,
    title: 'Product Return',
    image: 'https://picsum.photos/id/1/200/300',
    weight: 0,
  },
  {
    id: 2,
    title: 'Product Return',
    image: 'https://picsum.photos/id/1/200/300',
    weight: 0,
  },
  {
    id: 3,
    title: 'Product Return',
    image: 'https://picsum.photos/id/1/200/300',
    weight: 0,
  },
];

export const ProductReturn = () => {
  const styles = useReturnProductStyles();
  const { theme } = useTheme();

  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const toggleCheckbox = (id: number) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id],
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === product_return.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(product_return.map(item => item.id));
    }
  };

  const allSelected = selectedIds.length === product_return.length;

  return (
    <>
      <CommonHeader title="Return Product" showBackButton={true} />

      <CommonBox>
        <View style={styles.ReturnProductbox}>
          <Pressable style={styles.heading} onPress={toggleSelectAll}>
            <CommonText content="All Product Return" size={16} />
            <View style={[styles.radio, allSelected && styles.allselect]}>
              {allSelected && (
                <CommonImage
                  sourceType="localSvg"
                  svgSource="tick"
                  width={20}
                  height={20}
                  color={theme.colors.primary}
                  moreStyles={styles.checked}
                />
              )}
            </View>
          </Pressable>

          {product_return.map(item => (
            <OrderProduct
              key={item.id}
              title={item.title}
              image={item.image}
              weight={item.weight}
              chekbox
              checked={selectedIds.includes(item.id)}
              onPressCheckbox={() => toggleCheckbox(item.id)}
            />
          ))}
        </View>
      </CommonBox>

      <ButtonBottom
        title="Next"
        disabled={selectedIds.length === 0}
        onPress={() =>
          useNavs.navigate('ReturnProductSelected', {
            selected: selectedIds,
          })
        }
      />
    </>
  );
};
