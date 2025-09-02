import React from 'react';
import { Pressable, View, ScrollView } from 'react-native';
import { CommonBox, CommonButton, CommonText, CommonInput } from '@components';
import { useAuthStyles } from '../Auth_Styles';
import { useTheme } from '@themes';
import { useNavs } from '@hooks';
import Svg, {
  Defs,
  LinearGradient,
  Stop,
  Text as SvgText,
} from 'react-native-svg';
import { responsiveHeight, Pixelate } from '@utils';
import {} from 'react-native';
import {
  validateEmail,
  validatePhone,
  validatePassword,
} from 'src/common/components/auth-validation/AuthValidation';

export const Login = () => {
  const [states, setStates] = React.useState({
    email: '',
    password: '',
    isPasswordVisible: false,
    isHidden: true,
    phone: '',
  });
  const { theme } = useTheme();

  const styles = useAuthStyles();

  return (
    <CommonBox moreStyles={styles.container}>
      <Svg
        height={responsiveHeight(5)}
        width="100%"
        style={styles.gradientheading}>
        <Defs>
          <LinearGradient id="grad" x1="0" y1="0" x2="100%" y2="0">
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
          </LinearGradient>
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
        moreStyle={styles.text}
        content={'What is \n your phone number ?'}
      />
      {/* 
      <CommonInput
        placeholder="Enter Email address"
        value={states.email}
        onChangeText={(val: string) =>
          setStates(prev => ({ ...prev, email: val }))
        }
        leftIcon="email"
        leftIconHeight={5}
        leftIconWidth={5}
        moreContainerStyle={styles.inputContainer}
      />

      {states.email && !validateEmail(states.email) && (
        <CommonText
          content={'email is invalid'}
          moreStyle={{ color: 'red', marginBottom: 10 }}
        />
      )} */}

      <CommonInput
        placeholder="Phone Number"
        value={states.phone}
        onChangeText={(val: string) =>
          setStates(prev => ({ ...prev, phone: val }))
        }
        leftIcon="phone"
        leftIconHeight={5}
        leftIconWidth={5}
        maxLength={10}
        keyboardType="numeric"
        moreContainerStyle={styles.inputContainer}
      />

      {states.phone && !validatePhone(states.phone) && (
        <CommonText
          content={'Phone is invalid'}
          moreStyle={{ color: 'red', marginBottom: 10 }}
        />
      )}

      {/* <CommonInput
        placeholder="Account Password"
        value={states.password}
        onChangeText={(val: string) =>
          setStates(prev => ({ ...prev, password: val }))
        }
        secureTextEntry={states.isHidden}
        rightIcon={states.isHidden ? 'eye_hide' : 'eye_show'}
        onPressRightIcon={() =>
          setStates(prev => ({ ...prev, isHidden: !prev.isHidden }))
        }
        leftIcon="lock"
        leftIconHeight={5}
        leftIconWidth={5}
        rightIconHeight={5}
        rightIconWidth={5}
        moreContainerStyle={styles.inputContainer}
      />
      {states.password && !validatePassword(states.password) && (
        <CommonText
          content={'password is invalid'}
          moreStyle={{ color: 'red', marginBottom: 10 }}
        />
      )}

      <Pressable onPress={() => useNavs.navigate('Forget')}>
        <CommonText moreStyle={styles.forget} content="Forget Password?" />
      </Pressable> */}

      <CommonButton
        label={'Send Code'}
        textColor={theme.colors.primary}
        textSize={17}
        width={342}
        height={56}
        onPress={() => useNavs.navigate('Home')}
        moreButtonStyle={[
          styles.button,
          {
            opacity:
              validateEmail(states.email) && validatePassword(states.password)
                ? 1
                : 0.4,
          },
        ]}
      />
      {/* </ScrollView> */}

      <View style={[styles.bottomLine, { marginBottom: 20 }]}>
        <CommonText
          moreStyle={styles.account}
          content="Don't have an account?"
        />
        <CommonText moreStyle={styles.signup_link} content=" Sign Up" />
      </View>
    </CommonBox>
  );
};
