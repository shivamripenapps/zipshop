import React from 'react';
import { CommonText, CommonHeader, CommonBox, ButtonBottom } from '@components';
import { AddressComponent } from './AddressComponent';
import { AddAddressModal } from '../add-address-modal';
import { AddAddressWithMapModal } from '../add-address-modal/components';

export const Address = () => {
  const [states, setStates] = React.useState({
    showModal: false,
    showMapModal: false,
  });
  return (
    <>
      <CommonHeader title={'Address'} showBackButton={true} />
      <CommonBox>
        <AddAddressModal
          visible={states.showModal}
          onClose={() => {
            setStates({ ...states, showModal: false });
          }}
          onPress={() => {
            setStates({ ...states, showMapModal: true });
          }}
        />
        <AddAddressWithMapModal
          visible={states.showMapModal}
          onClose={() => {
            setStates({ showMapModal: false, showModal: false });
          }}
        />
        <AddressComponent
          place="Home"
          address="h-143 4517 Washington Ave. Manchester, Kentucky 39495"
        />
        <AddressComponent
          place="Office"
          address="2118 Thornridge Cir. Syracuse, Connecticut 35624"
        />
      </CommonBox>
      <ButtonBottom
        title="Add New Address"
        onPress={() => {
          setStates({ ...states, showModal: true });
        }}
      />
    </>
  );
};
