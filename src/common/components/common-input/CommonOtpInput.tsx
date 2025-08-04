import * as React from 'react';
import {View, TextInput, Platform} from 'react-native';
import {useInpuptStyles} from './Styles';

type Props = {
  otp: string[];
  setOtp: any;
  focusedIndex: number;
  setFocusedIndex: any;
  isOtpValid: boolean;
  //isFilled: (val: number) => void;
  otpInputs: any;
  handleOtpChange: (val1: number, val2: string) => void;
  handleInputBlur: () => void;
  handleInputFocus: (val: number) => void;
  handleKeyPress: (val1: any, val2: number) => void;
};
export const CommonOtpInput: React.FC<Props> = ({
  otp,
  setOtp,
  handleOtpChange,
  focusedIndex,
  setFocusedIndex,
  isOtpValid,
  //isFilled,
  otpInputs,
  handleInputBlur,
  handleInputFocus,
  handleKeyPress,
}) => {
  const styles = useInpuptStyles();

  const handleIsFilled = (index: number) => {
    return otp?.[index]?.length === 1;
  };

  return (
    <View style={styles.otpContainer1}>
      {otp.map((digit, index) => {
        return (
          <TextInput
            key={index?.toString()}
            style={[
              styles.otpContainer2,
              focusedIndex == index && styles.otpInputFocused,
              isOtpValid && handleIsFilled(index) && styles.otpInputFilled,
              !isOtpValid && handleIsFilled(index) && styles.otpInputError,
            ]}
            autoComplete="sms-otp"
            textContentType="oneTimeCode"
            value={digit}
            onChangeText={text => {
              if (Platform.OS === 'ios' && text?.length > 5) {
                setOtp(text?.trim()?.split('')?.map(String));
                setFocusedIndex(5);
                otpInputs.current[5]?.focus();
              } else if (Platform.OS === 'ios' && text?.length < 6) {
                if (
                  index == focusedIndex &&
                  text?.length > 0 &&
                  text?.length < 2
                ) {
                  handleOtpChange(index, text?.[0]);
                }
              } else {
                if (text?.length > 0) {
                  if (/^\d*$/.test(text)) {
                    handleOtpChange(index, text);
                  }
                }
              }
            }}
            maxLength={
              Platform.OS === 'android'
                ? 1
                : Platform.OS === 'ios' && otp?.[0]?.length === 1
                ? 1
                : otp?.[1]?.length === 1
                ? 1
                : otp?.[2]?.length === 1
                ? 1
                : otp?.[3]?.length === 1
                ? 1
                : otp?.[4]?.length === 1
                ? 1
                : otp?.[5]?.length === 1
                ? 1
                : 6
            }
            keyboardType="numeric"
            // autoFocus={index === 0}
            ref={ref => (otpInputs.current[index] = ref)}
            onFocus={() => handleInputFocus(index)}
            onBlur={() => handleInputBlur()}
            onKeyPress={e => handleKeyPress(e, index)}
            selection={{start: digit.length, end: digit.length}}
          />
        );
      })}
    </View>
  );
};
