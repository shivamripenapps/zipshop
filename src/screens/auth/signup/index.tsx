import { CommonButton, CommonInput, CommonText, CommonBox } from '@components';
import { View, Text, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';

<<<<<<< HEAD
import { useAuthStyles } from '../Auth_Styles';
=======
import { SignUpStyles } from './style';
>>>>>>> 1ba50e834987f0c738f2ff3d25ad830dde91ace1
import { useTheme } from '@themes';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
  SCREEN_WIDTH,
} from '@utils';
import LinearGradient from 'react-native-linear-gradient';
import { useNavs } from '@hooks';
import { Pixelate } from '@utils';

import Svg, {
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Text as SvgText,
} from 'react-native-svg';
import LocationPermissionModal from 'src/screens/app/components/location-permission-modal';

export const SignUp = () => {
  const [states, setStates] = useState({
    emailorPhone: '',
    isChecked: false,
  });

  const styles = SignUpStyles();
  const { theme } = useTheme();

  const isValidEmailOrPhone = (emailorPhone: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;
    return emailRegex.test(emailorPhone) || phoneRegex.test(emailorPhone);
  };

  const isFormValid =
    isValidEmailOrPhone(states.emailorPhone) && states.isChecked;

  const [showModal, setShowModal] = useState(true);
  return (
    <CommonBox moreStyles={styles.main}>
      <LocationPermissionModal
        visible={showModal}
        onGranted={coords => console.log('Location:', coords)}
        onDismiss={() => setShowModal(false)}
      />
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
          ZipShop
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
        value={states.emailorPhone}
        onChangeText={(val: string) =>
          setStates(prev => ({ ...prev, emailorPhone: val }))
        }
        moreContainerStyle={styles.input}
        leftIcon="emailicon"
        leftIconHeight={5}
        leftIconWidth={5}
        inputStyle={styles.inputTitle}
      />

      <View style={styles.checkboxContainer}>
        <TouchableOpacity
          onPress={() => {
            setStates(prev => ({ ...prev, isChecked: !prev.isChecked }));
          }}>
          {states.isChecked ? (
            <LinearGradient
              colors={[theme.colors.gradient1, theme.colors.gradient2]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.gradientCheckbox}>
              <Text style={styles.checkmark}>✓</Text>
            </LinearGradient>
          ) : (
            <View style={styles.checkbox} />
          )}
        </TouchableOpacity>

        <View style={{ width: SCREEN_WIDTH / 1.3 }}>
          <Text style={styles.normalText}>
            By continuing, I agree to zipshop’s{' '}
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
            useNavs.navigate('VerifyOtp', {
              emailOrPhone: states.emailorPhone,
            });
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
