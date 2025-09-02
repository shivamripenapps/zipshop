import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { CommonText } from '@components';
import { useProfileStyles } from './style_profile';
import { CommonImage } from '@components';
import { IconBackground } from 'src/common/components/icon-background/IconBack';
import { IconTypes } from '@icons';
import { useNavs } from '@hooks';
import { AuthStacks } from 'src/routes/rootNavigator/auth-stack/AuthStacks';
import { TermsAndCondition } from 'src/screens/auth/terms&condition';

type Props = {
  label: string;
  icon: IconTypes;
  //  icon : keyof typeof IconTypes;
  navScreen?: string;
};
export const AccInformation: React.FC<Props> = ({ icon, label, navScreen }) => {
  const styles = useProfileStyles();

  return (
    <TouchableOpacity
      onPress={() => {
        useNavs.navigate(navScreen);
      }}>
      <View style={styles.main_profile}>
        <View style={styles.iconLabelRow}>
          <IconBackground source={icon} />
          <CommonText content={label} size={16} moreStyle={styles.labelText} />
        </View>
        {/* <Acc_arrow width={24} height={24} /> */}
        <CommonImage
          sourceType="localSvg"
          svgSource="acc_arrow"
          width={24}
          height={24}
        />
      </View>
      <View style={styles.divider} />
    </TouchableOpacity>
  );
};
