import React from 'react';
import { CommonBox, CommonText, CommonInput, CommonButton } from '@components';
import { useTheme } from '@themes';
import { useAuthStyles } from '../Auth_Styles';
import { ArrowLeft } from '@icons';
import { View, Pressable } from 'react-native';
import { useNavs } from '@hooks';
import { Pixelate, responsiveHeight, responsiveWidth } from '@utils';
import { countryCodes } from '../CountryCode';
import { AppBottom, GradientProgressBar } from '@components';

import { useCreateAccountStyles } from './style';

import { responsiveFontSize, validatePhone, validateEmail } from '@utils';

import Svg, {
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Text as SvgText,
} from 'react-native-svg';
import { useState } from 'react';

import { useRoute } from '@react-navigation/native';
import {
  KeyboardGestureArea,
  KeyboardAwareScrollView,
  KeyboardToolbar,
} from 'react-native-keyboard-controller';

export const CreateAccount = () => {
  const styles = useCreateAccountStyles();
  const { theme } = useTheme();
  const [states, setStates] = useState({
    name: '',
    email: '',
    referralCode: '',
  });

  const isEmailValid = validateEmail(states.email) && states.name.length > 0;

  const route = useRoute();

  const { phone } = (route.params ?? {}) as { phone?: string };

  return (
    <CommonBox moreStyles={styles.main}>
      <KeyboardGestureArea style={{ flex: 1 }}>
        <KeyboardAwareScrollView
          bottomOffset={62}
          contentContainerStyle={{ paddingBottom: responsiveHeight(10) }}>
          <View style={styles.headerContainer}>
            <Pressable
              onPress={() => {
                useNavs.goback();
              }}
              style={styles.backButton}>
              <ArrowLeft width={20} height={20} />
            </Pressable>

            <Svg pointerEvents="none" height={responsiveHeight(5)} width="100%">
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
                fontSize={Pixelate.fontPixel(30)}
                fontWeight="bold"
                x="50%"
                y="50%"
                textAnchor="middle"
                alignmentBaseline="middle">
                ZipShop
              </SvgText>
            </Svg>
          </View>

          <GradientProgressBar progress={1} />
          <CommonText
            content={'Enter your personal\ninformation'}
            moreStyle={styles.heading}
            lineHeight={responsiveHeight(4)}
          />
          <CommonInput
            placeholder="Enter Name"
            placeholderTextColor={theme.colors.textMain}
            value={states.name}
            onChangeText={(val: string) =>
              setStates(prev => ({ ...prev, name: val }))
            }
            moreContainerStyle={{ marginTop: responsiveHeight(3) }}
            inputStyle={styles.inputTitle}
            leftIcon="user"
            leftIconHeight={7}
            leftIconWidth={7}
          />
          <CommonInput
            placeholder="Enter Email address"
            placeholderTextColor={theme.colors.textMain}
            value={states.email}
            onChangeText={(val: string) =>
              setStates(prev => ({ ...prev, email: val }))
            }
            moreContainerStyle={styles.input}
            inputStyle={styles.inputTitle}
            leftIcon="emailinput"
            leftIconHeight={7}
            leftIconWidth={7}
            keyboardType="email-address"
          />
          <CommonInput
            placeholder="Enter Referral Code (Optional)"
            placeholderTextColor={theme.colors.textMain}
            value={states.referralCode}
            onChangeText={(val: string) =>
              setStates(prev => ({ ...prev, referralCode: val }))
            }
            moreContainerStyle={styles.input}
            inputStyle={styles.inputTitle}
            leftIcon="referral_code"
            leftIconHeight={7}
            leftIconWidth={7}
          />
          <CommonInput
            value={phone ?? ''}
            editable={false}
            moreContainerStyle={styles.input}
            inputStyle={styles.inputTitle}
            leftIcon="phone"
            leftIconHeight={7}
            leftIconWidth={7}
            rightIcon="verified"
            rightIconHeight={6}
            rightIconWidth={6}
          />

          <CommonButton
            label={'Send Code'}
            height={54}
            textColor={theme.colors.primary}
            textSize={responsiveFontSize(2.1)}
            moreButtonStyle={[
              styles.button,
              { opacity: isEmailValid ? 1 : 0.4 },
            ]}
            onPress={() => {
              if (isEmailValid) {
                useNavs.reset({
                  index: 0,
                  routes: [{ name: 'AppStacks' }],
                });
              }
            }}
          />
        </KeyboardAwareScrollView>
      </KeyboardGestureArea>
      <AppBottom />
    </CommonBox>
  );
};
