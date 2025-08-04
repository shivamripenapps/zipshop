import { View, TextInput, Keyboard } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { useStyles } from './CustomOtpInputStyles';
import { useTheme } from '@themes';

interface Props {
  otpp: string;
  setOtpp: (otp: string) => void;
}

export const OtpInput: React.FC<Props> = ({ otpp, setOtpp }) => {
  const otpLength = 6;
  const otpInputArray = new Array(otpLength).fill('');
  const inputRef = useRef<TextInput>(null);
  const styles = useStyles();
  const { theme } = useTheme();
  const [otp, setOtp] = useState(otpInputArray);
  const [activeOtpIndex, setActiveOtpIndex] = useState(0);

  const handleChange = (value: string, index: number) => {
    const newOtp = [...otp];

    if (value === 'Backspace') {
      if (!newOtp[index]) {
        setActiveOtpIndex(index - 1);
      } else {
        newOtp[index] = '';
      }
    } else {
      if (/^\d$/.test(value)) {
        newOtp[index] = value;
        setActiveOtpIndex(index + 1);
      }
    }

    setOtp([...newOtp]);
    setOtpp(newOtp.join(''));
  };

  const handlePaste = (value: string) => {
    if (value.length === otpLength && /^\d+$/.test(value)) {
      Keyboard.dismiss();
      const newOtp = value.split('');
      setOtp([...newOtp]);
      setOtpp(value);
    }
  };

  useEffect(() => {
    inputRef.current?.focus();
  }, [activeOtpIndex]);

  return (
    <View style={styles.container}>
      {otpInputArray.map((_, index) => (

        <View style={styles.linearGradient}>
          <View style={styles.innerContainer}>
            <TextInput
              style={styles.inputText}
              keyboardType="numeric"
              ref={activeOtpIndex === index ? inputRef : null}
              onKeyPress={({ nativeEvent }) =>
                handleChange(nativeEvent.key, index)
              }
              onChangeText={handlePaste}
              value={otp[index] || ''}
              maxLength={1}
            />
          </View>
        </View>
      ))}
    </View>
  );
};
