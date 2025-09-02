import React from 'react';
import { CommonBox, CommonText, CommonInput, CommonButton } from '@components';
import { useTheme } from '@themes';
import { useAuthStyles } from '../Auth_Styles';
import { ArrowLeft } from '@icons';
import { View, Pressable } from 'react-native';
import { useNavs } from '@hooks';
import { responsiveHeight, responsiveWidth, Pixelate } from '@utils';
import { CreatePasswordStyles } from './style';

export const CreatePassword = () => {
  const { theme } = useTheme();
  const styles = CreatePasswordStyles();
  const [states, setStates] = React.useState({
    new_password: '',
    confirm_password: '',
    isHidden1: true,
    isHidden2: true,
    isPassmatch: false,
  });

  const handlepass = (_new_password: string, _confirm_password: string) => {
    return (
      _new_password.length >= 4 &&
      _confirm_password.length >= 4 &&
      _new_password === _confirm_password
    );
  };

  const isValid = handlepass(states.new_password, states.confirm_password);

  return (
    <CommonBox moreStyles={styles.main}>
      <View style={styles.headerContainer}>
        <Pressable
          onPress={() => {
            useNavs.navigate('VerifyOtp');
          }}
          style={styles.backButton}>
          <ArrowLeft width={20} height={20} />
        </Pressable>
        <CommonText content={'Create New Password'} lineHeight={20} size={20} />
      </View>
      <CommonText
        content={'Create Your Password'}
        moreStyle={styles.heading}
        lineHeight={responsiveHeight(5)}
      />
      <CommonText
        content={
          'Create a password for your ZipShop \naccount with atleast 8 characters. It\n should be a combination of Alphabets \nand Numbers.'
        }
        lineHeight={responsiveHeight(3)}
        moreStyle={styles.subHeading}
      />
      <CommonInput
        placeholder="NewPassword"
        placeholderTextColor={theme.colors.subheading}
        value={states.new_password}
        onChangeText={(val: string) =>
          setStates(prev => ({ ...prev, new_password: val }))
        }
        secureTextEntry={states.isHidden1}
        rightIcon={states.isHidden1 ? 'eye_hide' : 'eye_show'}
        onPressRightIcon={() =>
          setStates(prev => ({ ...prev, isHidden1: !prev.isHidden1 }))
        }
        rightIconHeight={5}
        rightIconWidth={5}
        moreContainerStyle={styles.input}
        inputStyle={styles.inputTitle}
      />

      <CommonInput
        placeholder="ConfirmNewPassword"
        placeholderTextColor={theme.colors.subheading}
        value={states.confirm_password}
        onChangeText={(val: string) =>
          setStates(prev => ({ ...prev, confirm_password: val }))
        }
        secureTextEntry={states.isHidden2}
        rightIcon={states.isHidden2 ? 'eye_hide' : 'eye_show'}
        onPressRightIcon={() =>
          setStates(prev => ({ ...prev, isHidden2: !prev.isHidden2 }))
        }
        rightIconHeight={5}
        rightIconWidth={5}
        moreContainerStyle={[
          styles.input,
          { marginTop: responsiveHeight(3.2) },
        ]}
        inputStyle={styles.inputTitle}
      />

      <CommonButton
        label={'Set Password'}
        disabled={!isValid}
        width={responsiveWidth(85)}
        height={responsiveHeight(6)}
        textSize={Pixelate.fontPixel(17)}
        textColor={theme.colors.primary}
        moreButtonStyle={[styles.button, { opacity: isValid ? 1 : 0.4 }]}
        onPress={() => useNavs.navigate('CreateAccount')}
      />
    </CommonBox>
  );
};
