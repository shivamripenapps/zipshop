import { CommonBox, CommonHeader } from '@components';
import React from 'react';
import { Button, GestureResponderEvent, Text, View } from 'react-native';
import CartProductItem from '../mycart/components';

export const ReturnProductSelected = () => {
  return (
    <>
      <CommonHeader title="Return Product" showBackButton={true} />
      <View></View>
    </>
  );
};
