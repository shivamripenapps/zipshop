import { CommonText, CommonBox, CommonButton } from '@components';
import { View, Pressable, TextInput } from 'react-native';
import { useAuthStyles } from '../Auth_Styles';
import { ArrowLeft } from '@icons';
import { useNavs } from '@hooks';
import { Pixelate, responsiveHeight, responsiveWidth } from '@utils';
import { useTheme } from '@themes';
import { useRoute } from '@react-navigation/native';
import React, { useRef, useState, useEffect } from 'react';

export const VerifyOtp = () => {
  const styles = useAuthStyles();

  const { theme } = useTheme();

  const route = useRoute();
  // const { email } = route.params as { email: string };
  const email =
    (route.params as { email?: string })?.email ?? 'shivam@gmail.com';

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<TextInput[]>([]);

  const handleChange = (val: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);

    if (val && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const [secondsLeft, setSecondsLeft] = useState(120);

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
    setSecondsLeft(120);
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
        content={`A code has been sent to \n ${email}`}
        lineHeight={responsiveHeight(3)}
        moreStyle={styles.text}
      />

      <View style={styles.otpInputContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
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
        label={'Verify'}
        width={responsiveWidth(85)}
        height={responsiveHeight(6)}
        textSize={Pixelate.fontPixel(17)}
        textColor={theme.colors.primary}
        onPress={() => {
          useNavs.navigate('CreatePassword');
        }}
        moreButtonStyle={[
          styles.button,
          { opacity: otp.every(digit => digit !== '') ? 1 : 0.5 },
        ]}
        disabled={!otp.every(digit => digit !== '')}
      />
    </CommonBox>
  );
};
