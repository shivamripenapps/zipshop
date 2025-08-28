import React from 'react';
import { CommonBox, CommonText, CommonInput, CommonButton } from '@components';
import { useTheme } from '@themes';
import { ArrowLeft } from '@icons';
import { View, Pressable } from 'react-native';
import { useNavs } from '@hooks';
import { Pixelate, responsiveHeight, responsiveWidth } from '@utils';
import { countryCodes } from '../CountryCode';
import { CreateAccountStyles } from './style';

import { Dropdown } from 'react-native-element-dropdown';

export const CreateAccount = () => {
  const { theme } = useTheme();
  const styles = CreateAccountStyles();
  const [states, setStates] = React.useState({
    name: '',
    value: '+91',
    number: '',
  });

  const countryDropdownData = countryCodes.map(item => ({
    ...item,
    label: `${item.emoji} ${item.dial_code}`,
  }));

  const isValid =
    states.name.trim() !== '' && states.number.trim().length >= 10;

  return (
    <CommonBox moreStyles={styles.main}>
      <View style={styles.headerContainer}>
        <Pressable
          onPress={() => {
            useNavs.navigate('CreatePassword');
          }}
          style={styles.backButton}>
          <ArrowLeft height={20} width={20} />
        </Pressable>
        <CommonText size={20} content={'Create Your Account'} />
      </View>

      <CommonText
        content={'Create Your Account'}
        moreStyle={styles.heading}
        lineHeight={responsiveHeight(5)}
      />

      <CommonText
        content={
          'Please complete the following \n information to create your account'
        }
        moreStyle={styles.subHeading}
        lineHeight={responsiveHeight(3)}
      />

      <CommonInput
        placeholder="Your Name"
        placeholderTextColor={theme.colors.subheading}
        value={states.name}
        onChangeText={(val: string) =>
          setStates(prev => ({ ...prev, name: val }))
        }
        moreContainerStyle={styles.input}
        inputStyle={styles.inputTitle}
      />

      <CommonInput
        placeholder="shivam@gmail.com"
        value=""
        onChangeText={() => console.log('Hello')}
        placeholderTextColor={theme.colors.subheading}
        moreContainerStyle={[
          styles.input,
          {
            marginTop: responsiveHeight(3.2),
          },
        ]}
        editable={false}
      />

      <View style={styles.mobileContainer}>
        <Dropdown
          data={countryDropdownData}
          labelField="label"
          valueField="dial_code"
          value={states.value}
          onChange={(val: string) =>
            setStates(prev => ({ ...prev, value: val }))
          }
          style={styles.dropdown}
          renderItem={item => (
            <CommonText content={`${item.emoji} (${item.dial_code})`} />
          )}
        />

        <CommonInput
          placeholder="Phone Number"
          value={states.number}
          onChangeText={(val: string) =>
            setStates(prev => ({ ...prev, number: val }))
          }
          placeholderTextColor={theme.colors.subheading}
          moreContainerStyle={styles.phoneinput}
          keyboardType="numeric"
        />
      </View>

      <CommonButton
        label={'Continue'}
        disabled={!isValid}
        textColor={theme.colors.primary}
        moreButtonStyle={[styles.button, { opacity: !isValid ? 0.5 : 1 }]}
        width={responsiveWidth(85)}
        height={responsiveHeight(6)}
        textSize={Pixelate.fontPixel(17)}
        onPress={() => useNavs.navigate('AddAddress')}
      />
    </CommonBox>
  );
};
