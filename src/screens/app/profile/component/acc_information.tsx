import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { CommonText } from '@components';
import { useprofileStyles } from './style_profile';
import { ArrowRight } from '@icons';

type Props = {
  item: any;
};

export const AccInformation: React.FC<Props> = ({ item }) => {
  const styles = useprofileStyles();

  return (
    <TouchableOpacity onPress={() => console.log('Pressed')}>
      <View style={styles.main_profile}>
        <View style={styles.iconLabelRow}>
          <item.Icon width={24} height={24} />
          <CommonText
            content={item.label}
            size={16}
            moreStyle={styles.labelText}
          />
        </View>
        <ArrowRight width={24} height={24} />
      </View>
      <View style={styles.divider} />
    </TouchableOpacity>
  );
};
