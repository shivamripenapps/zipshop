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

interface Props {
  title: string;
  onPress: () => void;
}

export const BottomButton = ({ title, onPress }: Props) => {
  const { theme } = useTheme();
  return (
    <View
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.colors.primary,
        shadowColor: '#000000',
        shadowOffset: {
          width: 0,
          height: -2,
        },
        shadowOpacity: 0.05,
        shadowRadius: 16,
        elevation: 8,
        height: UtilsFunc?.isIos() ? 100 : 90,
        paddingBottom: 20,
      }}>
      <CommonButton
        label={title}
        onPress={onPress}
        width={responsiveWidth(90)}
        height={responsiveHeight(5.5)}
        textColor={theme.colors.primary}
        textSize={responsiveFontSize(2.1)}
        moreButtonStyle={{}}
      />
    </View>
  );
};
