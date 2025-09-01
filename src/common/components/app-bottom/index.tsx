import { Pressable, Text, View } from 'react-native';
import { useAppBottomStyles } from './style';
import { useNavs } from '@hooks';

export const AppBottom = () => {
  const styles = useAppBottomStyles();
  return (
    <View style={styles.bottomContainer}>
      <Text style={styles.normalText}>
        By continuing, I agree to Zip Grocery Store’s
      </Text>
      <Text>
        <Text
          onPress={() => {
            useNavs.navigate('TermsAndCondition');
          }}
          style={styles.linkText}>
          Terms of use
        </Text>
        <Text style={styles.normalText}> and </Text>
        <Text
          onPress={() => {
            useNavs.navigate('PrivacyPolicy');
          }}
          style={styles.linkText}>
          Privacy Policy
        </Text>
      </Text>
    </View>
  );
};
