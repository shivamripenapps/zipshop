import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { CommonText } from '@components';
import { useProfileStyles } from './style_profile';
import { CommonImage } from '@components';
import { IconBackground } from 'src/common/components/icon-background/IconBack';

type Props = {
  item: {
    label: string;
    icon: React.ComponentType<any>;
  };
};
export const AccInformation: React.FC<Props> = ({ item }) => {
  const styles = useProfileStyles();

  return (
    <TouchableOpacity onPress={() => console.log('Pressed')}>
      <View style={styles.main_profile}>
        <View style={styles.iconLabelRow}>
          <IconBackground source={item.icon} />
          <CommonText
            content={item.label}
            size={16}
            moreStyle={styles.labelText}
          />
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
