import React, { useState } from 'react';
import { Pressable, View, TextInput } from 'react-native';
import { CustomRadioButton } from '../../../screens/app/return-product/component/RadioButton';
import { useReturnProductStyles } from '../../app/return-product/styles_return';
import { ButtonBottom, CommonHeader, CommonText } from '@components';
import { useNavs } from '@hooks';
import { ReturnProduct } from './component/ReturnProduct';
import { ScrollView } from 'react-native-gesture-handler';
import { useTheme } from '@themes';
import { IconBackground } from 'src/common/components/icon-background/IconBack';
import { ReturnRequest } from './component/ReturnRequest';

export const ReturnProductSelected = () => {
  const [reason, setReason] = useState('');
  const [otherReason, setOtherReason] = useState('');
  const [pickupOption, setPickupOption] = useState('');
  const [selectedAddress, setSelectedAddress] = useState('');
  const [visible, setVisible] = useState(false);
  const isValid = () => {
    if (reason === '' || pickupOption === '' || selectedAddress === '') {
      return false;
    }
    return true;
  };

  const styles = useReturnProductStyles();
  const { theme } = useTheme();

  const reasonOptions = [
    { label: 'Wrong Item Received', value: 'Wrong Item Received' },
    {
      label: 'Product is Damaged or Defective',
      value: 'Product is Damaged or Defective',
    },
    { label: 'Not As Described', value: 'Not As Described' },
    { label: 'Others', value: 'Others' },
  ];

  const pickupOptions = [
    { label: 'Drop-Off at On Site', value: 'Drop-Off at On Site' },
    { label: 'Home Pack-up', value: 'Home Pack-up' },
  ];

  const addressOptions = [
    {
      label:
        '8502, Preston Road, Inglewood, Maine Bay, Juneau, Alaska, US - 99801',
      value:
        '8502, Preston Road, Inglewood, Maine Bay, Juneau, Alaska, US - 99801',
      addressNo: 1,
    },
    {
      label:
        '1247, Elmwood Avenue, Ridgefield, Hudson Lane, Sacramento, California, US - 95814',
      value:
        '1247, Elmwood Avenue, Ridgefield, Hudson Lane, Sacramento, California, US - 95814',
      addressNo: 2,
    },
  ];
  const address = true;

  const handleSubmit = () => {
    console.log({
      reason: reason === 'Others' ? otherReason : reason,
      pickupOption,
      selectedAddress,
    });
    setVisible(true);
  };

  return (
    <>
      <CommonHeader title="Return Product" showBackButton />
      <ScrollView>
        <View style={styles.appContainer}>
          <ReturnProduct
            name="India gate gold standard classic basmati rice"
            image="https://picsum.photos/id/1/200/300"
            price={100}
            quantity={10}
          />

          <ReturnProduct
            name="India gate gold standard classic basmati rice"
            image="https://picsum.photos/id/1/200/300"
            price={100}
            quantity={10}
          />

          <View style={styles.address_section}>
            <CommonText
              content="Select Your Reason To Return"
              moreStyle={styles.title}
            />
            <CustomRadioButton
              options={reasonOptions}
              selectedValue={reason}
              onSelect={setReason}
            />

            {reason === 'Others' && (
              <>
                <View style={styles.upload_view}>
                  <View style={styles.upload_box}>
                    <CommonText
                      content="Upload image"
                      color={theme.colors.upload_image}
                    />
                    <IconBackground source="return_upload" />
                  </View>
                </View>

                <TextInput
                  style={styles.reason_input}
                  placeholder="Enter message"
                  value={otherReason}
                  placeholderTextColor={theme.colors.secondary}
                  onChangeText={setOtherReason}
                />
              </>
            )}
          </View>

          <View style={styles.address_section}>
            <CommonText
              content="Select Return Option"
              moreStyle={styles.title}
            />
            <CustomRadioButton
              options={pickupOptions}
              selectedValue={pickupOption}
              onSelect={setPickupOption}
            />
          </View>

          <View style={styles.address_section}>
            <View style={styles.address_heading}>
              <CommonText content="Pick-up Address" moreStyle={styles.title} />
              <Pressable onPress={() => useNavs.navigate('Address')}>
                <CommonText
                  content="+ Add New address"
                  color={theme.colors.upload_button}
                />
              </Pressable>
            </View>
            <CustomRadioButton
              options={addressOptions}
              selectedValue={selectedAddress}
              onSelect={setSelectedAddress}
              address={address}
              moreStyle={styles.radio_text}
            />
          </View>
        </View>
      </ScrollView>

      <ButtonBottom
        title="Submit"
        onPress={handleSubmit}
        disabled={!isValid()}
      />
      <ReturnRequest
        visible={visible}
        setVisible={setVisible}
        onConfirm={() => {
          setVisible(false);
          useNavs.navigate('MyBookings');
        }}
      />
    </>
  );
};
