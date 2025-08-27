import { CommonButton, CommonInput, CommonText, CommonBox } from '@components';
import { View, Text, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';

import { useAuthStyles } from '../Auth_Styles';
import { useTheme } from '@themes';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
  SCREEN_WIDTH,
} from '@utils';

import { useNavs } from '@hooks';
import { Pixelate } from '@utils';

import Svg, {
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Text as SvgText,
} from 'react-native-svg';

export const SignUp = () => {
  const [states, setStates] = useState({
    email: '',
    isChecked: false,
  });

  const styles = useAuthStyles();
  const { theme } = useTheme();

  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
  const isFormValid = isValidEmail(states.email) && states.isChecked;

  return (
    <CommonBox moreStyles={styles.main}>
      <Svg
        height={responsiveHeight(5)}
        width="100%"
        style={styles.gradientLogo}>
        <Defs>
          <SvgLinearGradient id="grad" x1="0" y1="0" x2="100%" y2="0">
            <Stop
              offset="0"
              stopColor={theme.colors.gradient1}
              stopOpacity="1"
            />
            <Stop
              offset="1"
              stopColor={theme.colors.gradient2}
              stopOpacity="1"
            />
          </SvgLinearGradient>
        </Defs>
        <SvgText
          fill="url(#grad)"
          fontSize={Pixelate.fontPixel(40)}
          fontWeight="bold"
          x="50%"
          y="50%"
          textAnchor="middle"
          alignmentBaseline="middle">
          Zip Shop
        </SvgText>
      </Svg>
      <CommonText
        content={'Sign up to your account'}
        moreStyle={styles.heading}
        lineHeight={responsiveHeight(5)}
      />
      <CommonText
        content={
          'Signup using either your email \n address or your mobile number'
        }
        lineHeight={responsiveHeight(3)}
        moreStyle={styles.text}
      />

      <CommonInput
        placeholder="Enter Email or Mobile"
        placeholderTextColor={theme.colors.subheading}
        value={states.email}
        onChangeText={(val: string) =>
          setStates(prev => ({ ...prev, email: val }))
        }
        moreContainerStyle={styles.input}
        leftIcon="emailicon"
        leftIconHeight={5}
        leftIconWidth={5}
        inputStyle={styles.inputTitle}
      />
      <View style={styles.checkboxContainer}>
        <TouchableOpacity
          style={[styles.checkbox, states.isChecked && styles.checkedBox]}
          onPress={() => {
            setStates(prev => ({ ...prev, isChecked: !prev.isChecked }));
          }}>
          {states.isChecked && <Text style={styles.checkmark}>✓</Text>}
        </TouchableOpacity>

        <View style={{ width: SCREEN_WIDTH / 1.3 }}>
          <Text style={styles.normalText}>
            By continuing, I agree to ebease’s{' '}
            <Text style={styles.linkText}>Terms of use and Privacy Policy</Text>
          </Text>
        </View>
      </View>
      <CommonButton
        label={'Verify'}
        disabled={!isFormValid}
        width={responsiveWidth(85)}
        height={responsiveHeight(6)}
        textColor={theme.colors.primary}
        textSize={responsiveFontSize(2.1)}
        moreButtonStyle={[styles.button, { opacity: isFormValid ? 1 : 0.4 }]}
        onPress={() => {
          if (isFormValid) {
            useNavs.navigate('VerifyOtp', { email: states.email });
          }
        }}
      />

      <View style={styles.alreadyAccount}>
        <CommonText
          moreStyle={styles.account}
          content="Already have an account?"
          lineHeight={responsiveHeight(3)}
        />
        <CommonText
          moreStyle={styles.login_link}
          content=" Login"
          lineHeight={responsiveHeight(3)}
        />
      </View>
    </CommonBox>
  );
};
