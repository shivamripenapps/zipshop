import React from 'react';
import { CommonText, CommonHeader, CommonBox, ButtonBottom } from '@components';
import { AddressComponent } from './AddressComponent';

export const Address = () => {
  return (
    <>
      <CommonBox>
        <CommonHeader title={'Address'} showBackButton={true} />
        <AddressComponent place="Home" address="Dhaka, Bangladesh, 1212" />
      </CommonBox>
      <ButtonBottom title="Add New Address" onPress={() => {}} />
    </>
  );
};



