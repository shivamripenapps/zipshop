import React from 'react';
import { CommonBox, CommonText, CommonInput, CommonButton } from '@components';
import { useTheme } from '@themes';
import { useAuthStyles } from '../Styles';
import { Pressable, View, ScrollView } from 'react-native';
import { useNavs } from '@hooks';
import { ArrowLeft } from '@icons';

export const Forget = () => {
  const { theme } = useTheme();
  const styles = useAuthStyles();

  const [states, setStates] = React.useState({
    emailorPhone: '',
    error: '',
  });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[0-9]{10}$/;

  const handleForget = (emailorPhone: string) => {
    if (emailRegex.test(emailorPhone) || phoneRegex.test(emailorPhone)) {
      return true;
    } else {
      return false;
    }
  };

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
          content={'Forget Password'}
          moreStyle={styles.forget_heading}
        />

        <CommonText
          content={
            'Provide your registered email or phone\n and we will send you a link'
          }
          moreStyle={styles.forget_subheading}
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

        {states.emailorPhone && !handleForget(states.emailorPhone) && (
          <CommonText
            content={'email or phone is invalid'}
            moreStyle={{ color: 'red', marginBottom: 10 }}
          />
        )}

        <CommonButton
          label={'Send Code'}
          textColor={theme.colors.primary}
          fontWeight="bold"
          moreButtonStyle={[
            styles.button,
            { opacity: handleForget(states.emailorPhone) ? 1 : 0.4 },
          ]}
          textSize={17}
        />
      </ScrollView>
    </CommonBox>
  );
};
