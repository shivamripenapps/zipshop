import React from 'react';
import { View, Text } from 'react-native';
import { useReturnProductStyles } from '../styles_return';
import { ButtonBottom, CommonBox, CommonHeader, CommonText } from '@components';
import { useNavs } from '@hooks';

export const ProductReturn = () => {
  const styles = useReturnProductStyles();
  return (
    <>
      <CommonHeader title="Product Return" showBackButton={true} />
      <CommonBox>
        <View style={styles.ReturnProductbox}>
          <View style={styles.heading}>
            <CommonText content={'All Product Return'} size={16} />
            <View style={styles.radio} />
          </View>
          <CommonText content={'No Product Return'} size={16} />
          <CommonText content={'No Product Return'} size={16} />
          <CommonText content={'No Product Return'} size={16} />
          <CommonText content={'No Product Return'} size={16} />
        </View>
      </CommonBox>
      <ButtonBottom
        title="Next"
        onPress={() => useNavs.navigate('ReturnProductSelected')}
      />
    </>
  );
};
