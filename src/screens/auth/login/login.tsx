import React from 'react';
import { Pressable, View, ScrollView } from 'react-native';
import { CommonBox, CommonButton, CommonText, CommonInput } from '@components';
import { useAuthStyles } from '../Styles';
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

export const Login = () => {
  const [states, setStates] = React.useState({
    emailorPhone: '',
    password: '',
    isPasswordVisible: false,
    isHidden: true,
  });
  const { theme } = useTheme();

  const styles = useAuthStyles();
  const emailregex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[0-9]{10}$/;
  const passwordregex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

  const handleEmail = (emailorPhone: string) => {
    if (emailregex.test(emailorPhone) || phoneRegex.test(emailorPhone)) {
      return true;
    } else {
      return false;
    }
  };

  const handlePassword = (password: string) => {
    if (passwordregex.test(password) && password.length > 8) {
      return true;
    } else {
      return false;
    }
  };

  return (
    <CommonBox moreStyles={styles.container}>
      {/* <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'flex-start',
        }}
        keyboardShouldPersistTaps="handled"> */}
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
          Zip Shop
        </SvgText>
      </Svg>

      <CommonText moreStyle={styles.text} content="Login to Your Account" />

      <CommonText
        content={
          'Provide your registered Email Address\nor mobile number to login to your\n ZipShop Account'
        }
        moreStyle={styles.subtext}
      />

      <CommonInput
        placeholder="Enter Email or Mobile"
        value={states.emailorPhone}
        onChangeText={(val: string) =>
          setStates(prev => ({ ...prev, emailorPhone: val }))
        }
        leftIcon="emailinput"
        leftIconHeight={5}
        leftIconWidth={5}
        moreContainerStyle={styles.inputContainer}
      />

      {states.emailorPhone && !handleEmail(states.emailorPhone) && (
        <CommonText
          content={'email or phone is invalid'}
          moreStyle={{ color: 'red', marginBottom: 10 }}
        />
      )}

      <CommonInput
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
      {states.password && !handlePassword(states.password) && (
        <CommonText
          content={'password is invalid'}
          moreStyle={{ color: 'red', marginBottom: 10 }}
        />
      )}

      <Pressable onPress={() => useNavs.navigate('Forget')}>
        <CommonText moreStyle={styles.forget} content="Forget Password?" />
      </Pressable>

      <CommonButton
        label={'Login'}
        textColor={theme.colors.primary}
        fontWeight="bold"
        textSize={17}
        width={342}
        height={56}
        onPress={() => useNavs.navigate('Home')}
        moreButtonStyle={[
          styles.button,
          {
            opacity:
              handleEmail(states.emailorPhone) &&
              handlePassword(states.password)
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
