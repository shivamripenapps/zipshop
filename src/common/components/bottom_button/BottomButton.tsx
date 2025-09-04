import React from 'react';
import { View } from 'react-native';
import { CommonButton } from '@components';
import { useTheme } from '@themes';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
  UtilsFunc,
} from '@utils';
import { StyleBottomButton } from './StyleBottomButton';

type Props = {
  title: string;
  onPress: () => void;
};

export const ButtonBottom: React.FC<Props> = ({ title, onPress }) => {
  const styles = StyleBottomButton();
  const { theme } = useTheme();
  return (
    <View style={styles.container}>
      <CommonButton
        label={title}
        onPress={onPress}
        width={responsiveWidth(90)}
        height={responsiveHeight(5.5)}
        textColor={theme.colors.primary}
        textSize={responsiveFontSize(2.1)}
        // moreButtonStyle={{}}
      />
    </View>
  );
};
