import {
  CommonText,
  CommonBox,
  CommonButton,
  GradientProgressBar,
  AppBottom,
} from '@components';
import { View, Pressable, TextInput, Text } from 'react-native';
import { VerifyOtpStyles } from './style';
import { ArrowLeft } from '@icons';
import { useNavs } from '@hooks';
import { Pixelate, responsiveFontSize, responsiveHeight } from '@utils';
import { useTheme } from '@themes';
import { useRoute } from '@react-navigation/native';
import { useRef, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import Svg, {
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Text as SvgText,
} from 'react-native-svg';

export const VerifyOtp = () => {
  const styles = VerifyOtpStyles();

  const { theme } = useTheme();

  const route = useRoute();

  const { phone } = (route.params ?? {}) as { phone?: string };

  const [states, setStates] = useState({
    otp: ['', '', '', '', '', ''],
  });
  const inputRefs = useRef<TextInput[]>([]);

  const handleChange = (val: string, index: number) => {
    const newOtp = [...states.otp];
    newOtp[index] = val;
    setStates({ ...states, otp: newOtp });

    if (val && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (
      e.nativeEvent.key === 'Backspace' &&
      states.otp[index] === '' &&
      index > 0
    ) {
      inputRefs.current[index - 1].focus();
    }
  };

  return (
    <CommonBox moreStyles={styles.main}>
      <View style={styles.headerContainer}>
        <Pressable
          onPress={() => {
            useNavs.navigate('Login');
            console.log(phone);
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

      <GradientProgressBar progress={0.5} />
      <CommonText
        content={'We just texted you\nwhat’s the code'}
        moreStyle={styles.heading}
        lineHeight={responsiveHeight(4)}
      />

      <View style={styles.otpInputContainer}>
        {states.otp.map((digit, index) => (
          <LinearGradient
            key={index}
            colors={
              digit
                ? [theme.colors.gradient1, theme.colors.gradient2]
                : [theme.colors.optinput, theme.colors.optinput]
            }
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradientBox}>
            <TextInput
              ref={ref => {
                if (ref) inputRefs.current[index] = ref;
              }}
              value={digit}
              onChangeText={val => handleChange(val, index)}
              onKeyPress={e => handleKeyPress(e, index)}
              maxLength={1}
              style={styles.otpInput}
              keyboardType="number-pad"
            />
          </LinearGradient>
        ))}
      </View>

      <Text style={styles.text}>
        We have sent the code <Text style={styles.boldPhone}>+91 {phone}</Text>
      </Text>

      <CommonButton
        label={'Verify Code'}
        height={54}
        textColor={theme.colors.primary}
        textSize={responsiveFontSize(2.1)}
        onPress={() => {
          useNavs.navigate('CreateAccount');
        }}
        moreButtonStyle={[
          styles.button,
          { opacity: states.otp.every(digit => digit !== '') ? 1 : 0.5 },
        ]}
        disabled={!states.otp.every(digit => digit !== '')}
      />

      <AppBottom />
    </CommonBox>
  );
};
