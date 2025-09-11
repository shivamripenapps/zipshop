import React from 'react';
import { CommonText, CommonHeader, CommonBox, ButtonBottom } from '@components';
import { AddressComponent } from './AddressComponent';

export const Address = () => {
  return (
    <>
      <CommonHeader title={'Address'} showBackButton={true} />
      <CommonBox>
        <AddressComponent
          place="Home"
          address="h-143 4517 Washington Ave. Manchester, Kentucky 39495"
        />
        <AddressComponent
          place="Office"
          address="2118 Thornridge Cir. Syracuse, Connecticut 35624"
        />
      </CommonBox>
      <ButtonBottom title="Add New Address" onPress={() => {}} />
    </>
  );
};
