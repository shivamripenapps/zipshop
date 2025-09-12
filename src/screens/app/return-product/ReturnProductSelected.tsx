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

export const ReturnProductSelected = () => {
  const [reason, setReason] = useState('');
  const [otherReason, setOtherReason] = useState('');
  const [pickupOption, setPickupOption] = useState('');
  const [selectedAddress, setSelectedAddress] = useState('');
  const styles = useReturnProductStyles();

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
        'Address 01\n8502, Preston Road, Inglewood, Maine Bay, Juneau, Alaska, US - 99801',
      value:
        'Address 01\n8502, Preston Road, Inglewood, Maine Bay, Juneau, Alaska, US - 99801',
    },
    {
      label:
        'Address 02\n1247, Elmwood Avenue, Ridgefield, Hudson Lane, Sacramento, California, US - 95814',
      value:
        'Address 02\n1247, Elmwood Avenue, Ridgefield, Hudson Lane, Sacramento, California, US - 95814',
    },
  ];

  const handleSubmit = () => {
    console.log({
      reason: reason === 'Others' ? otherReason : reason,
      pickupOption,
      selectedAddress,
    });
  };
  const { theme } = useTheme();

  return (
    <>
      <CommonHeader title="Return Product" showBackButton />
      <ScrollView>
        <View style={styles.appContainer}>
          {/* Example Products */}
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

          {/* Section 1 - Reason */}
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
              <View style={styles.upload_view}>
                <View style={styles.upload_box}>
                  <CommonText
                    content="Upload image"
                    color={theme.colors.upload_image}
                  />
                  <IconBackground source="return_upload" />
                </View>
              </View>
            )}

            {reason === 'Others' && (
              <TextInput
                style={styles.reason_input}
                placeholder="Enter Message"
                value={otherReason}
                placeholderTextColor={theme.colors.secondary}
                onChangeText={setOtherReason}
              />
            )}
          </View>

          {/* Section 2 - Pickup Option */}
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

          {/* Section 3 - Address */}
          <View style={styles.address_section}>
            <View style={styles.address_heading}>
              <CommonText content="Pick-up Address" moreStyle={styles.title} />
              <Pressable
                onPress={() => {
                  useNavs.navigate('Address');
                }}>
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
              moreStyle={styles.radio_text}
            />
          </View>
        </View>
      </ScrollView>
      <ButtonBottom title="Submit" onPress={handleSubmit} />
    </>
  );
};
