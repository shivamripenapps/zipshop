import React from 'react';
import { View } from 'react-native';
import { CommonImage, CommonText } from '@components';
import { useTheme } from '@themes';
import { useAuthStyles } from '../../Styles';

type Props2 = {
  url: string;
  name: string;
};

export const BeverageCard: React.FC<Props2> = ({ url = '', name = '' }) => {
  const styles = useAuthStyles();
  const { theme } = useTheme();

  return (
    <View style={styles.beverageCardContainer}>
      {/* Image container */}
      <View style={styles.beverageImageBox}>
        <CommonImage
          sourceType="url"
          source={url}
          width={'100%'}
          height={'100%'}
        />
      </View>
      <CommonText
        content={name}
        size={10}
        color={theme.colors.secondary}
        moreStyle={styles.beverageNameText}
      />
    </View>
  );
};

//bevarge container --> (2)image container + 1 text container
