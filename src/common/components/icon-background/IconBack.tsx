import React from 'react';

import { CommonImage } from '@components';
import { useTheme } from '@themes';
import LinearGradient from 'react-native-linear-gradient';
import { responsiveWidth } from '@utils';
import { IconTypes } from '@icons';

type Props = {
  source: React.ComponentType<any>;
  color?: string;
};

export const IconBackground: React.FC<Props> = ({ source: Icon }) => {
  const { theme } = useTheme();
  return (
    <LinearGradient
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      colors={[theme.colors.gradient11, theme.colors.gradient22]}
      style={{
        width: responsiveWidth(10),
        height: responsiveWidth(10),
        borderRadius: responsiveWidth(5),
        backgroundColor: theme.colors.transparent0,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Icon width={20} height={20} />
    </LinearGradient>
  );
};
