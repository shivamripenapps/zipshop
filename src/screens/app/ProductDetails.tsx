import { CommonBox, CommonText } from '@components';
import { ArrowLeft } from '@icons';
import { responsiveHeight } from '@utils';
import { Text, View } from 'react-native';
import { useAuthStyles } from '../auth/Styles';

export const ProdductDetails = () => {
  const styles = useAuthStyles();
  return (
    <CommonBox moreStyles={styles.main}>
      <View style={styles.headerContainer}>
        <ArrowLeft width={20} height={20} />
        <CommonText content={'Product Details'} lineHeight={20} size={20} />
      </View>
    </CommonBox>
  );
};
