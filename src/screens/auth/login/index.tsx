import {
  AppBottom,
  CommonBox,
  CommonButton,
  CommonInput,
  CommonText,
} from '@components';

import { useLoginStyles } from './style';
import { useTheme } from '@themes';
import {
  responsiveHeight,
  Pixelate,
  responsiveFontSize,
  validatePhone,
} from '@utils';

import Svg, {
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Text as SvgText,
} from 'react-native-svg';
import { Text, View } from 'react-native';
import { useState } from 'react';
import { useNavs } from '@hooks';

export const Login = () => {
  const styles = useLoginStyles();
  const { theme } = useTheme();
  const [states, setStates] = useState({
    phone: '',
  });

  const isPhoneValid = validatePhone(states.phone);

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
          fontSize={Pixelate.fontPixel(30)}
          fontWeight="bold"
          x="50%"
          y="50%"
          textAnchor="middle"
          alignmentBaseline="middle"
          >
          ZipShop
        </SvgText>
      </Svg>
      <View style={styles.borderLine} />
      <CommonText
        content={'What’s your\nphone number?'}
        moreStyle={styles.heading}
        lineHeight={responsiveHeight(4)}
      />
      <CommonInput
        placeholder="Phone Number"
        placeholderTextColor={theme.colors.textMain}
        value={states.phone}
        onChangeText={(val: string) =>
          setStates(prev => ({ ...prev, phone: val }))
        }
        moreContainerStyle={styles.input}
        inputStyle={styles.inputTitle}
        keyboardType="numeric"
        leftIcon="phone"
        leftIconHeight={7}
        leftIconWidth={7}
        maxLength={10}
      />

      <CommonButton
        label={'Send Code'}
        height={54}
        textColor={theme.colors.primary}
        textSize={responsiveFontSize(2.1)}
        moreButtonStyle={[styles.button, { opacity: isPhoneValid ? 1 : 0.4 }]}
        onPress={() => {
          if (isPhoneValid) {
            useNavs.navigate('VerifyOtp', {
              phone: states.phone,
            });
          }
        }}
      />

      <AppBottom />
    </CommonBox>
  );
};
