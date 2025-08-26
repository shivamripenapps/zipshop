import React from 'react';
import { CommonBox, CommonText, CommonInput, CommonButton } from '@components';
import { useTheme } from '@themes';
import { useAuthStyles } from '../Styles';
import { ArrowLeft } from '@icons';
import { View, Pressable, ScrollView } from 'react-native';
import { useNavs } from '@hooks';

export const Reset = () => {
  const { theme } = useTheme();
  const styles = useAuthStyles();
  const [states, setStates] = React.useState({
    new_password: '',
    confirm_password: '',
    isHidden1: true,
    isHidden2: true,
    isPassmatch: false,
  });

 const regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
  const handlepass = (new_password: string, confirm_password: string) => {
   
    const isValidFormat = regex.test(new_password);
    const isMatch = new_password === confirm_password;
    return isValidFormat && isMatch;
  };

  const isValid = handlepass(states.new_password, states.confirm_password);

  return (
    <CommonBox moreStyles={styles.container}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'flex-start',
        }}
        keyboardShouldPersistTaps="handled">
        <View style={styles.pass_arrow}>
          <Pressable
            onPress={() => {
              useNavs.navigate('Login');
            }}
            style={styles.arrow_btn}>
            <ArrowLeft height={20} width={20} />
          </Pressable>
          <CommonText
            size={20}
            fontType="InterBold"
            content={'Password Recovery'}
            moreStyle={styles.pass_recovery}
          />
        </View>

        <CommonText
          size={24}
          fontType="InterBold"
          content={'Reset Password'}
          moreStyle={styles.forget_heading}
        />

        <CommonText
          content={'Create a new password for your \n ZipShop account with atleast 8\ncharacters. It should be a combination \n of Alphabets and Numbers.'
          }
          moreStyle={styles.forget_subheading}
        />

        <CommonInput
          placeholder="New password"
          value={states.new_password}
          onChangeText={(val: string) =>
            setStates(prev => ({ ...prev, new_password: val }))
          }
          placeholderTextColor={theme.colors.subtext}
          secureTextEntry={states.isHidden1}
          rightIcon={states.isHidden1 ? 'eye_hide' : 'eye_show'}
          onPressRightIcon={() =>
            setStates(prev => ({ ...prev, isHidden1: !prev.isHidden1 }))
          }
          rightIconHeight={5}
          rightIconWidth={5}
          moreContainerStyle={styles.inputContainer}
        />

        <CommonInput
          placeholder="Confirm password"
          value={states.confirm_password}
          onChangeText={(val: string) =>
            setStates(prev => ({ ...prev, confirm_password: val }))
          }
          placeholderTextColor={theme.colors.subtext}
          secureTextEntry={states.isHidden2}
          rightIcon={states.isHidden2 ? 'eye_hide' : 'eye_show'}
          onPressRightIcon={() =>
            setStates(prev => ({ ...prev, isHidden2: !prev.isHidden2 }))
          }
          rightIconHeight={5}
          rightIconWidth={5}
          moreContainerStyle={styles.inputContainer1}
        />

        {states.confirm_password.length > 0 && !isValid && (
          <CommonText
            content={
              'Passwords must match and be at least 8 characters \n with letters and numbers.'
            }
            moreStyle={{ color: 'red', marginBottom: 10 }}
          />
        )}

        <CommonButton
          label={'Set Password'}
          disabled={!isValid}
          textColor={theme.colors.primary}
          fontWeight="bold"
          moreButtonStyle={[styles.button, { opacity: isValid ? 1 : 0.4 }]}
          textSize={17}
          width={342}
          height={56}
          onPress={() => console.log('pressed')}
        />
      </ScrollView>
    </CommonBox>
  );
};