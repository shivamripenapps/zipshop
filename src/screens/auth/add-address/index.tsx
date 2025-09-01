import React from 'react';
import { CommonBox, CommonText, CommonInput, CommonButton } from '@components';
import { useTheme } from '@themes';
import { useAuthStyles } from '../Auth_Styles';
import { AddAddressStyles } from './style';
import { ArrowLeft } from '@icons';
import { View, Pressable } from 'react-native';
import { useNavs } from '@hooks';
import { Pixelate, responsiveHeight, responsiveWidth } from '@utils';

import { countryCodes } from '../CountryCode';

import { Dropdown } from 'react-native-element-dropdown';

export const AddAddress = () => {
  const { theme } = useTheme();
  const styles = AddAddressStyles();
  const [states, setStates] = React.useState({
    address: '',
    value: '',
    name: '',
    pincode: '',
  });

  const countryDropdownData = countryCodes.map(item => ({
    ...item,
    label: `${item.name}`,
  }));

  const isValid =
    states.address.trim() !== '' && states.pincode.trim().length >= 6;

  return (
    <CommonBox moreStyles={styles.main}>
      <View style={styles.headerContainer}>
        <Pressable
          onPress={() => {
            useNavs.navigate('CreateAccount');
          }}
          style={styles.backButton}>
          <ArrowLeft height={20} width={20} />
        </Pressable>
        <CommonText size={20} content={'Create Your Account'} />
      </View>

      <CommonText
        content={'Add Address'}
        moreStyle={styles.heading}
        lineHeight={responsiveHeight(5)}
      />

      <CommonText
        content={'Add your address. You can add more\ndelivery address later'}
        moreStyle={styles.subHeading}
        lineHeight={responsiveHeight(3)}
      />

      <CommonInput
        placeholder="Your Address"
        placeholderTextColor={theme.colors.subheading}
        value={states.address}
        onChangeText={(val: string) =>
          setStates(prev => ({ ...prev, address: val }))
        }
        moreContainerStyle={styles.input}
        inputStyle={styles.inputTitle}
      />

      <Dropdown
        data={countryDropdownData}
        labelField="label"
        valueField="name"
        value={states.value}
        onChange={(val: string) => setStates(prev => ({ ...prev, value: val }))}
        style={styles.addressDropdown}
        renderItem={item => <CommonText content={`${item.name}`} />}
      />
      <Dropdown
        data={countryDropdownData}
        labelField="label"
        valueField="name"
        value={states.value}
        onChange={(val: string) => setStates(prev => ({ ...prev, value: val }))}
        style={styles.addressDropdown}
        renderItem={item => <CommonText content={`${item.name}`} />}
      />
      <Dropdown
        data={countryDropdownData}
        labelField="label"
        valueField="name"
        value={states.value}
        onChange={(val: string) => setStates(prev => ({ ...prev, value: val }))}
        style={styles.addressDropdown}
        renderItem={item => <CommonText content={`${item.name}`} />}
      />

      <CommonInput
        placeholder="PINCode"
        placeholderTextColor={theme.colors.subheading}
        value={states.pincode}
        onChangeText={(val: string) =>
          setStates(prev => ({ ...prev, pincode: val }))
        }
        moreContainerStyle={[styles.input, { marginTop: responsiveHeight(3) }]}
        inputStyle={styles.inputTitle}
        keyboardType="numeric"
      />

      <CommonButton
        label={'Continue'}
        disabled={!isValid}
        textColor={theme.colors.primary}
        moreButtonStyle={[styles.button, { opacity: isValid ? 1 : 0.4 }]}
        width={responsiveWidth(85)}
        height={responsiveHeight(6)}
        textSize={Pixelate.fontPixel(17)}
        onPress={() => useNavs.navigate('SignUp')}
      />
    </CommonBox>
  );
};
