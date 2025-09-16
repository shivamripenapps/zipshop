import { CommonHeader } from '@components';
import React from 'react';
import { MyOrderList } from './component/OrderComponent';

export const MyOrderlist = () => {
  return (
    <>
      <CommonHeader title="My Order List" showBackButton={true} />
      <MyOrderList />
    </>
  );
};
