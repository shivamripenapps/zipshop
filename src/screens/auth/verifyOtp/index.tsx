import { CommonText, CommonBox, CommonButton } from '@components';
import { View, Pressable, TextInput } from 'react-native';
import { VerifyOtpStyles } from './style';
import { ArrowLeft } from '@icons';
import { useNavs } from '@hooks';
import { Pixelate, responsiveHeight, responsiveWidth } from '@utils';
import { useTheme } from '@themes';
import { useRoute } from '@react-navigation/native';
import React, { useRef, useState, useEffect } from 'react';
import LinearGradient from 'react-native-linear-gradient';

export const VerifyOtp = () => {
  const styles = VerifyOtpStyles();

  const { theme } = useTheme();

  const route = useRoute();
  const emailOrPhone =
    (route.params as { emailOrPhone?: string })?.emailOrPhone ??
    'shivam@gmail.com';
  // const { emailOrPhone } = route.params as { emailOrPhone: string };

  const [states, setStates] = React.useState({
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

  const [secondsLeft, setSecondsLeft] = useState(60);

  useEffect(() => {
    if (secondsLeft === 0) return;

    const timer = setInterval(() => {
      setSecondsLeft(prevTime => prevTime - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft]);

  const formatTime = (secs: number): string => {
    const minutes = Math.floor(secs / 60);
    const seconds = secs % 60;
    return `${minutes < 10 ? '0' : ''}${minutes}:${
      seconds < 10 ? '0' : ''
    }${seconds}`;
  };

  const handleResend = () => {
    setSecondsLeft(60);
  };

  return (
    <CommonBox moreStyles={styles.main}>
      <View style={styles.headerContainer}>
        <Pressable
          onPress={() => {
            useNavs.navigate('SignUp');
          }}
          style={styles.backButton}>
          <ArrowLeft width={20} height={20} />
        </Pressable>
        <CommonText content={'Verify Otp'} lineHeight={20} size={20} />
      </View>
      <CommonText
        content={'6 - Digit Code'}
        moreStyle={styles.heading}
        lineHeight={responsiveHeight(5)}
      />
      <CommonText
        content={`A code has been sent to \n ${emailOrPhone}`}
        lineHeight={responsiveHeight(3)}
        moreStyle={styles.text}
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

      <View style={styles.otpTimerContainer}>
        <View>
          {secondsLeft > 0 ? (
            <CommonText content={`Resent code in ${formatTime(secondsLeft)}`} />
          ) : (
            <CommonText content={`Resent code in ${formatTime(secondsLeft)}`} />
          )}
        </View>

        <Pressable
          onPress={handleResend}
          disabled={secondsLeft > 0}
          style={{ opacity: secondsLeft > 0 ? 0.4 : 1 }}>
          <CommonText
            content={'Resent'}
            lineHeight={responsiveHeight(2)}
            moreStyle={styles.linkText}
          />
        </Pressable>
      </View>

      <CommonButton
        label={'Verify OTP'}
        width={responsiveWidth(85)}
        height={responsiveHeight(6)}
        textSize={Pixelate.fontPixel(17)}
        textColor={theme.colors.primary}
        onPress={() => {
          useNavs.navigate('CreatePassword');
        }}
        moreButtonStyle={[
          styles.button,
          { opacity: states.otp.every(digit => digit !== '') ? 1 : 0.5 },
        ]}
        disabled={!states.otp.every(digit => digit !== '')}
      />
    </CommonBox>
  );
};
