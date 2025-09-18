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
  disabled?: boolean;
};

export const ButtonBottom: React.FC<Props> = ({
  title,
  onPress,
  disabled = false,
}) => {
  const styles = StyleBottomButton();
  const { theme } = useTheme();
  return (
    <View style={styles.container}>
      <CommonButton
        label={title}
        onPress={onPress}
        disabled={disabled}
        width={responsiveWidth(90)}
        height={responsiveHeight(5.5)}
        textColor={theme.colors.primary}
        textSize={responsiveFontSize(2.1)}
      />
    </View>
  );
};
