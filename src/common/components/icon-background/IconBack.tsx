import React from 'react';

import { CommonImage } from '@components';
import { useTheme } from '@themes';
import LinearGradient from 'react-native-linear-gradient';
import { responsiveWidth } from '@utils';
import { IconTypes } from '@icons';

type Props = {
  source: IconTypes;
  backgroundWidth?: number;
  backgroundHeight?: number;
  iconWidth?: number;
  iconHeight?: number;
};

export const IconBackground: React.FC<Props> = ({
  source,
  backgroundWidth = 10,
  backgroundHeight = 10,
  iconWidth = 6,
  iconHeight = 6,
}) => {
  const { theme } = useTheme();
  return (
    <LinearGradient
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      colors={[theme.colors.gradient11, theme.colors.gradient22]}
      style={{
        width: responsiveWidth(backgroundWidth),
        height: responsiveWidth(backgroundHeight),
        borderRadius: responsiveWidth(backgroundWidth / 2),
        backgroundColor: theme.colors.transparent0,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <CommonImage
        sourceType="localSvg"
        svgSource={source}
        width={responsiveWidth(iconWidth)}
        height={responsiveWidth(iconHeight)}
        // color={color ?? theme.colors.white}
      />
    </LinearGradient>
  );
};
