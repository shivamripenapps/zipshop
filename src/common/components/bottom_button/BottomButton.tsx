import React from 'react';
import { View } from 'react-native';
import { CommonButton } from '@components';
import { useTheme } from '@themes';
import { responsiveHeight, UtilsFunc } from '@utils';
import { CommonText } from '@components';

interface Props {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}

export const BottomButton = ({ title, onPress, disabled }: Props) => {
  <CommonText content={title} />;
  const { theme } = useTheme();
  return (
    <View
      style={{
        marginTop: responsiveHeight(2),
        height: UtilsFunc?.isIos() ? 80 : 75,
        // backgroundColor: theme.colors.primary,
        backgroundColor: 'red',
        borderTopColor: theme.colors.primary,
        borderTopWidth: 0.5,
        shadowColor: theme.colors.borderColor1,
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 1,
        shadowRadius: 16,
        elevation: 2,
        paddingHorizontal: 15,
      }}>
      <CommonButton
        width="100%"
        height={responsiveHeight(6)}
        label={title}
        onPress={onPress}
        disabled={disabled}
      />
    </View>
  );
};
